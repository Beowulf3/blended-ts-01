function sendDoneStatus(callback: Callback) {
  callback("done");
}
type Callback = (element: string) => void;
console.log(sendDoneStatus);
