const form = document.getElementById("contactForm");
const register = document.getElementById("registerForm");
function getCookie(name) {
  let cookieValue = null;
  if (document.cookie && document.cookie !== "") {
    const cookies = document.cookie.split(";");
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim();
      // Does this cookie string begin with the name we want?
      if (cookie.substring(0, name.length + 1) === name + "=") {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
        break;
      }
    }
  }
  return cookieValue;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = {
    fullName: form.elements.fullName.value,
    email: form.elements.email.value,
    subject: form.elements.subject.value,
    message: form.elements.message.value,
  };

  const url = "https://volkodoo.pythonanywhere.com/api/v1/contacts/";
  const csrftoken = getCookie("csrftoken");
  fetch(url, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify(formData),
    headers: {
      "Content-Type": "application/json",
      // credentials: "include",
      "X-CSRFToken": csrftoken,
      Authorization: `Bearer ${csrftoken}`,
      csrftoken: csrftoken,
    },
    credentials: "include",
  })
    .then((response) => {
      $("#sendmessage").addClass("show");
      $("#errormessage").removeClass("show");
      $(".contactForm").find("input, textarea").val("");
      $("#contactForm").addClass("d-none");
    })
    .catch((error) => console.error(error));
});

register.addEventListener("submit", function (event) {
  event.preventDefault();

  const formData = {
    fullName: document.getElementById("registerFullName").value,
    phone: document.getElementById("registerPhone").value,
    email: document.getElementById("registerEmail").value,
  };

  //   console.log("register form ", formData);

  // Désactiver le bouton soumettre
  $("#registerBtn").prop("disabled", true);

  // Ajouter la classe "disabled" au bouton soumettre
  $("#registerBtn").addClass("disabled");

  // Ajouter un loader sur le bouton soumettre
  $("#registerBtn").html('<i class="fa fa-spinner fa-spin"></i> En cours...');

  const url = "https://volkodoo.pythonanywhere.com/api/v1/participants/";
  const csrftoken = getCookie("csrftoken");
  fetch(url, {
    method: "POST",
    mode: "cors",
    body: JSON.stringify(formData),
    headers: {
      "Content-Type": "application/json",
      // credentials: "include",
      "X-CSRFToken": csrftoken,
      Authorization: `Bearer ${csrftoken}`,
      csrftoken: csrftoken,
    },
    credentials: "include",
  })
    .then((response) => {
      console.log(response);
      if (response.status === 201) {
        // Fermer le modal bootstrap
        $("#registerModal").modal("hide");
        Swal.fire({
          icon: "success",
          title: "Félicitations...",
          text: "Votre inscription à bien été enregistrée.",
          timer: 3000,
        });

        // Réinitialiser les champs de formulaire à leur valeur par défaut
        $("#registerForm")[0].reset();

        // Réactiver le bouton soumettre
        $("#registerBtn").prop("disabled", false);

        // Retirer la classe "disabled" du bouton soumettre
        $("#registerBtn").removeClass("disabled");

        // Remettre le texte d'origine sur le bouton soumettre
        $("#registerBtn").html("Envoyer");
      }

      // $("#sendmessage").addClass("show");
      // $("#errormessage").removeClass("show");
      // $('.contactForm').find("input, textarea").val("");
      // $("#contactForm").addClass("d-none");
    })
    .catch((error) => {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Une erreur est survenue lors l'inscription",
        timer: 3000,
      });
    });
});
