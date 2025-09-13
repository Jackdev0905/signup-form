import Swal from "sweetalert2";
// import 'animate.css';

export const sweetTopSuccessAlert = async (
  msg: string,
  duration: number = 2000
) => {
  await Swal.fire({
    position: "center",
    icon: "success",
    title: msg.replace("Definer: ", ""),
    showConfirmButton: false,
    timer: duration,
  });
};

export const sweetTopSmallSuccessAlert = async (
  msg: string,
  duration: number = 2000,
  enable_forward: boolean = false
) => {
  const Toast = Swal.mixin({
    toast: true,
    position: "top-end",
    showConfirmButton: false,
    timer: duration,
    timerProgressBar: true,
  });

  Toast.fire({
    icon: "success",
    title: msg,
  }).then((data) => {
    if (enable_forward) {
      window.location.reload();
    }
  });
};

export const sweetErrorAlert = async (msg: string, duration: number = 3000) => {
  await Swal.fire({
    icon: "error",
    title: msg,
    showConfirmButton: false,
    timer: duration,
  });
};

export const sweetLoginConfirmAlert = (
  msg: string,
  confirmButtonText: string
) => {
  return new Promise(async (resolve, reject) => {
    await Swal.fire({
      text: msg,
      showCancelButton: true,
      showConfirmButton: true,
      color: "#212121",
      confirmButtonColor: "#e92C28",
      cancelButtonColor: "#bdbdbd",
      confirmButtonText: confirmButtonText,
      cancelButtonText: "취소",
    }).then((response) => {
      if (response?.isConfirmed) {
        resolve(true);
        if (confirmButtonText !== "회원가입") window.location.href = "/login";
        else window.location.href = "/signup";
      } else resolve(false);
    });
  });
};
