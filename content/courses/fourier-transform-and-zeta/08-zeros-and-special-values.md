---
title: 영점과 특별한 값
summary: 함수 방정식에서 음의 짝수에 있는 자명한 영점과 음의 홀수에서의 유리수 값을 읽는다. 자명하지 않은 영점이 놓일 수 있는 자리와 그 대칭을 증명하고 리만 가설을 진술한다. 임계선 위에서 완비 제타 함수가 실숫값이라는 것, 음의 실수에서 제타 함수의 부호, 감마함수 하나로 쓴 함수 방정식도 다룬다.
concepts:
  - trivial-zeros-of-zeta
  - nontrivial-zeros-of-zeta
  - zeta-at-negative-integers
  - completed-zeta-on-the-critical-line
  - zeta-extension-examples
  - asymmetric-functional-equation
---

7단원의 [[completed-zeta-function|완비 제타 함수]], [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]], [[functional-equation-of-zeta|제타 함수의 함수 방정식]], [[entire-form-of-completed-zeta|극을 없앤 완비 제타 함수]]와 6단원의 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]을 먼저 읽는다고 가정합니다. 4단원의 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]과 소수 정리 강의의 [[zeta-nonvanishing-on-the-line|직선 Re s = 1 위에서 제타 함수는 0이 아니다]]도 씁니다. 앞 단원에서 함수를 만들었으니 이 단원에서는 그 함수가 어디에서 $0$이고 몇몇 점에서 어떤 값을 갖는지를 봅니다.

[[trivial-zeros-of-zeta|자명한 영점]]은 $-2, -4, -6, \dots$입니다. 감마함수의 역수가 $0$이 되는 자리에서 생기고 모두 중복도가 $1$입니다. 실수부가 $0$ 이하인 영점은 이것뿐입니다. $s = 0$에서는 $\Upsilon$의 극이 감마함수의 역수의 영점과 상쇄되어 $\zeta(0) = -\frac{1}{2}$이 됩니다.

나머지 영점은 모두 $0 < \operatorname{Re} s < 1$인 띠 안에 있습니다. [[nontrivial-zeros-of-zeta|자명하지 않은 영점과 임계띠]]에서는 이 영점이 $\Upsilon$의 영점과 중복도까지 같다는 것, 하나가 있으면 $1 - \rho$와 켤레에도 있다는 것, 허수부의 절댓값이 $3$보다 크다는 것을 증명합니다. 영점이 모두 $\operatorname{Re} s = \frac{1}{2}$ 위에 있다는 리만 가설은 증명되지 않은 명제이므로 진술하고 동치인 꼴만 적습니다. 자명하지 않은 영점이 실제로 있다는 것도 이 강의가 증명하지 않습니다.

[[zeta-at-negative-integers|음의 정수에서의 제타 함수의 값]]은 함수 방정식에 짝수를 넣어 얻습니다. $\zeta(2k)$에 있던 $\pi^{2k}$이 지워져 $\zeta(-1) = -\frac{1}{12}$, $\zeta(-3) = \frac{1}{120}$ 같은 유리수가 남습니다.

[[completed-zeta-on-the-critical-line|임계선 위의 완비 제타 함수]]는 다시 영점의 이야기입니다. $\operatorname{Re} s = \frac{1}{2}$ 위에서 $\Upsilon$은 실숫값을 갖는 연속함수입니다. 그래서 두 점에서 부호가 다르다는 것만 확인하면 그 사이에서 제타 함수가 $0$이 된다는 결론을 사잇값 정리로 얻습니다.

[[zeta-extension-examples|넓힌 제타 함수를 읽는 예]]에서는 왼쪽에서의 값을 발산하는 급수의 합으로 읽으면 안 되는 까닭과, 그 자리에서 쓸 수 있는 수렴하는 급수를 봅니다. 음의 실수에서의 부호가 음의 짝수를 지날 때마다 바뀐다는 것도 여기서 증명합니다.

마지막으로 [[asymmetric-functional-equation|비대칭꼴 함수 방정식]]은 두 감마함수를 하나로 모은 꼴입니다. 반사 공식과 배가 공식이 함께 쓰이고, 실수에서는 코사인이 든 식이 됩니다. 앞에서 따로 얻은 자명한 영점과 음의 홀수에서의 값이 이 한 식에서 다시 보입니다.
