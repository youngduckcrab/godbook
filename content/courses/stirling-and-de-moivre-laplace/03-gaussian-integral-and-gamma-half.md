---
title: 가우스 적분과 Γ(1/2)
summary: 부등식 1 + t ≤ exp(t) 를 n제곱해, |x| ≤ √n 에서 (1 − x²/n)ⁿ ≤ exp(−x²) 이고 모든 실수 x 에서 exp(−x²) ≤ (1 + x²/n)^(−n) 임을 보인다.
concepts:
  - exponential-and-power-squeeze
---

이 단원은 함수 $\exp(-x^2)$를 다룹니다. 지금 있는 항목은 $\exp(-x^2)$를 다항식과 다항식의 역수 사이에 끼우는 부등식입니다.

[[exponential-and-power-squeeze|지수함수를 거듭제곱으로 끼우기]]는 리만 적분 강의의 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), 곧 $1 + t \le \exp(t)$를 $t = -x^2/n$과 $t = x^2/n$에 쓰고 $n$제곱해서
$$
(1 - x^2/n)^n \le \exp(-x^2) \le (1 + x^2/n)^{-n}
$$
을 얻습니다. 왼쪽 부등식은 밑 $1 - x^2/n$이 $0$ 이상인 곳, 곧 $|x| \le \sqrt{n}$에서만 진술합니다. $n$제곱하는 단계가 밑이 $0$ 이상이기를 요구하기 때문입니다.
