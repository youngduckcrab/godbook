---
title: 지수함수를 거듭제곱으로 끼우기
title_en: Squeezing the Exponential Function Between Powers
aliases: [(1 − x²/n)ⁿ ≤ exp(−x²) ≤ (1 + x²/n)^(−n), exp(−x²) 의 거듭제곱 어림, power bounds for exp(−x²)]
kind: lemma
field: real-analysis
msc: ["26D07", "26A09"]
level: undergrad
summary: "자연수 n 과 0 ≤ y 에 대하여, y ≤ n 이면 0 ≤ (1 − y/n)ⁿ ≤ exp(−y) 이고 언제나 (1 + y/n)ⁿ ≤ exp(y) 이다. y = x² 로 두면 |x| ≤ √n 에서 (1 − x²/n)ⁿ ≤ exp(−x²) 이고, 모든 실수 x 에서 exp(−x²) ≤ (1 + x²/n)^(−n) ≤ 1 이다. 부등식 1 + t ≤ exp(t) 를 t = ±y/n 에 써서 n제곱한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, exponential-function, laws-of-exponential-function, real-power]
proof: full
sources:
  - ref: cerf-revisiting-de-moivre-laplace
    loc: "1절 Introduction 의 식 (2), p.3 (cerf.txt 줄 110–117); 2.1 Upper bound 의 식 (14), (15), p.5 (줄 255–266)"
    checked: original
    note: "출처는 식 (2) 'exp(t) ≥ 1 + t' 를 모든 실수 t 에서 쓰는 기본 부등식으로 두고(p.3), 그것이 exp(t) − 1 = ∫_0^t exp(s) ds 에서 쉽게 나온다고 적는다. 이 항목은 같은 부등식을 이 사이트의 지수함수의 덧셈 법칙 항목의 (4)에서 가져온다. 출처 2.1절은 곱 π(j, n) = ∏_{1≤ℓ≤j}(1 − j/(n+ℓ)) 의 인수마다 (2)를 써서 π(j, n) ≤ exp(−Σ j/(n+ℓ)) 를 얻는다(식 (15), p.5). 0 이상인 인수 1 − t 를 exp(−t) 로 눌러 곱을 지수함수로 누르는 것이 이 항목의 (1)의 (i)과 같은 발상이고, 이 항목은 인수가 모두 같은 1 − y/n 인 경우이다."
  - ref: lebl-basic-analysis
    loc: "5.4절(5.4.3 소절 Exercises) 연습문제 5.4.5 와 그 Note (p.212)"
    checked: original
    note: "출처 연습문제 5.4.5 는 eˣ = lim_{n→∞}(1 + x/n)ⁿ 을 보이라고 한다(p.212). 이 항목의 (1)의 (ii)는 0 이상인 y 에서 그 수열의 항이 극한 exp(y) 이하라는 것이고, (1)의 (i)은 x = −y 인 수열의 항(밑이 0 이상인 것)이 극한 exp(−y) 이하라는 것이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토. 지휘자가 Robbins 아래 끝의 부등식(24n > 11)과 θ_n 의 양쪽 어림을 n = 1, 2, 3, 10, 100 에서 다시 계산하고 출처의 12n+1 출현을 확인했다"
updated: 2026-12-17
---

:::statement
거듭제곱 $a^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number]]의 것이고, 지수함수 $\exp$는 [[exponential-function]]의 것이다. 양수 $a$의 음의 정수 지수 $a^{-n}$은 [[real-power]]의 것이며, 그 항목의 (2)에 의해 $a^{-n} = (a^n)^{-1}$이다. 절댓값 $|x|$는 [[absolute-value]]의 것이고, 제곱근 $\sqrt{n}$은 [[square-root-exists]]의 것이다. 자연수 $n$과 실수 $y$에 대하여 $y/n$은 $y\,n^{-1}$이다.

$n$을 자연수라 하자.

1. ($0$ 이상인 $y$의 꼴) $y$를 $0 \le y$인 실수라 하자.
   - (i) $y \le n$이면 $0 \le 1 - y/n$이고
     $$
     0 \le (1 - y/n)^n \le \exp(-y)
     $$
     이다.
   - (ii) $1 \le 1 + y/n$이고
     $$
     \begin{gathered}
     1 \le (1 + y/n)^n \le \exp(y), \\
     \exp(-y) \le \bigl((1 + y/n)^n\bigr)^{-1}, \\
     \bigl((1 + y/n)^n\bigr)^{-1} \le 1
     \end{gathered}
     $$
     이다.
   - (iii) $0 < y$이면 (i)의 $(1 - y/n)^n \le \exp(-y)$와 (ii)의 $(1 + y/n)^n \le \exp(y)$, $\exp(-y) \le \bigl((1 + y/n)^n\bigr)^{-1}$은 모두 등호 없이 성립한다. $y = 0$이면 (i), (ii)에 나오는 $0$이 아닌 수는 모두 $1$이다.
2. (아래 끝) $x$가 $|x| \le \sqrt{n}$인 실수이면 $0 \le 1 - x^2/n$이고
   $$
   0 \le (1 - x^2/n)^n \le \exp(-x^2)
   $$
   이다.
3. (위 끝) 모든 실수 $x$에서 $0 < 1 + x^2/n$이고
   $$
   \exp(-x^2) \le (1 + x^2/n)^{-n} \le 1
   $$
   이다.
4. (등호) $x \ne 0$이면 (2)의 $(1 - x^2/n)^n \le \exp(-x^2)$와 (3)의 $\exp(-x^2) \le (1 + x^2/n)^{-n}$은 등호 없이 성립한다. $x = 0$이면 $(1 - x^2/n)^n$, $\exp(-x^2)$, $(1 + x^2/n)^{-n}$은 모두 $1$이다.
:::

:::english
The power $a^n$ (with $n$ a nonnegative integer) is as in the entry on powers of a real number, and the exponential function $\exp$ is as in the entry on the exponential function. The negative integer power $a^{-n}$ of a positive number $a$ is as in the entry on real powers, and by statement (2) of that entry $a^{-n} = (a^n)^{-1}$. The absolute value $|x|$ is as in the entry on absolute value, and the square root $\sqrt{n}$ is as in the entry on the existence of square roots. For a natural number $n$ and a real number $y$, $y/n$ means $y\,n^{-1}$.

Let $n$ be a natural number.

1. (Form with a nonnegative $y$) Let $y$ be a real number with $0 \le y$.
   - (i) If $y \le n$, then $0 \le 1 - y/n$ and
     $$
     0 \le (1 - y/n)^n \le \exp(-y).
     $$
   - (ii) $1 \le 1 + y/n$ and
     $$
     \begin{gathered}
     1 \le (1 + y/n)^n \le \exp(y), \\
     \exp(-y) \le \bigl((1 + y/n)^n\bigr)^{-1}, \\
     \bigl((1 + y/n)^n\bigr)^{-1} \le 1
     \end{gathered}.
     $$
   - (iii) If $0 < y$, then the inequalities $(1 - y/n)^n \le \exp(-y)$ in (i) and $(1 + y/n)^n \le \exp(y)$, $\exp(-y) \le \bigl((1 + y/n)^n\bigr)^{-1}$ in (ii) all hold strictly. If $y = 0$, every nonzero number appearing in (i) and (ii) equals $1$.
2. (Lower end) If $x$ is a real number with $|x| \le \sqrt{n}$, then $0 \le 1 - x^2/n$ and
   $$
   0 \le (1 - x^2/n)^n \le \exp(-x^2).
   $$
3. (Upper end) For every real number $x$, $0 < 1 + x^2/n$ and
   $$
   \exp(-x^2) \le (1 + x^2/n)^{-n} \le 1.
   $$
4. (Equality) If $x \ne 0$, the inequalities $(1 - x^2/n)^n \le \exp(-x^2)$ in (2) and $\exp(-x^2) \le (1 + x^2/n)^{-n}$ in (3) hold strictly. If $x = 0$, the numbers $(1 - x^2/n)^n$, $\exp(-x^2)$ and $(1 + x^2/n)^{-n}$ all equal $1$.
:::

## 직관

[[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)는 직선 $1 + t$가 곡선 $\exp(t)$ 아래에 있다는 부등식 $1 + t \le \exp(t)$입니다. $t$ 자리에 작은 수 $-y/n$을 넣으면 $1 - y/n \le \exp(-y/n)$이고, 양쪽을 $n$번 곱하면 왼쪽은 $(1 - y/n)^n$, 오른쪽은 $\exp(-y/n)^n = \exp(-y)$가 됩니다. $t = y/n$을 넣고 같은 일을 하면 $(1 + y/n)^n \le \exp(y)$이고, 역수를 잡으면 방향이 뒤집혀 $\exp(-y)$가 $\bigl((1 + y/n)^n\bigr)^{-1}$ 아래에 옵니다. 그래서 $\exp(-y)$는 두 거듭제곱 사이에 끼입니다.

$n$번 곱하는 단계에는 조건이 하나 있습니다. 부등식 $a \le b$에서 $a^n \le b^n$을 얻으려면 $a$가 $0$ 이상이어야 합니다([[power-of-a-real-number]]의 (6)의 (ii)). 위 끝의 밑 $1 + y/n$은 늘 $1$ 이상이지만, 아래 끝의 밑 $1 - y/n$은 $y \le n$일 때만 $0$ 이상입니다. (2)의 조건 $|x| \le \sqrt{n}$은 $y = x^2$에서 이 조건 $x^2 \le n$을 뜻합니다.

## 증명

:::proof
실수의 계산과 순서는 [[real-number-arithmetic]]과 [[order-properties-of-reals]]로 한다. $n$은 자연수이므로 $0 < n$이고 $0 < n^{-1}$이며([[order-properties-of-reals]]의 (6)의 (i)), $1 \le n$이다.

**(1)의 증명.** $0 \le y$이므로 $0 \le y/n$이다([[order-properties-of-reals]]의 (4)의 (iii)).

(i) $y \le n$이면 양변에 $n^{-1}$을 곱해 $y/n \le 1$이고, 따라서 $0 \le 1 - y/n$이다([[order-properties-of-reals]]의 (3)의 (i)). [[power-of-a-real-number]]의 (6)의 (i)에 의해 $0 \le (1 - y/n)^n$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)를 $t = -y/n$에 쓰면 $1 - y/n \le \exp(-y/n)$이다. 왼쪽이 $0$ 이상이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $(1 - y/n)^n \le \exp(-y/n)^n$이다. 덧셈 법칙의 (3)을 $x = -y/n$에 쓰면 $\exp(-y/n)^n = \exp\bigl(n \cdot (-y/n)\bigr) = \exp(-y)$이다.

(ii) $0 \le y/n$이므로 $1 \le 1 + y/n$이다. [[power-of-a-real-number]]의 (2)의 (iv)에 의해 $1^n = 1$이므로, 같은 항목의 (6)의 (ii)에 의해 $1 \le (1 + y/n)^n$이다. 덧셈 법칙의 (4)를 $t = y/n$에 쓰면 $1 + y/n \le \exp(y/n)$이고, 왼쪽이 $0$ 이상이므로 (6)의 (ii)와 덧셈 법칙의 (3)에 의해 $(1 + y/n)^n \le \exp(y/n)^n = \exp(y)$이다.

이제 $b = (1 + y/n)^n$으로 두면 $1 \le b \le \exp(y)$이다. 양수 $a$, $c$가 $a \le c$이면 $c^{-1} \le a^{-1}$이다. $a = c$이면 두 역수가 같고, $a < c$이면 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $c^{-1} < a^{-1}$이기 때문이다. 이것을 $a = 1$, $c = b$와 $a = b$, $c = \exp(y)$에 쓰면 $b^{-1} \le 1$이고 $\exp(y)^{-1} \le b^{-1}$이다. 덧셈 법칙의 (2)에 의해 $\exp(y)^{-1} = \exp(-y)$이다.

(iii) $0 < y$이면 $0 < y/n$이므로 $\pm y/n \ne 0$이고, 덧셈 법칙의 (4)의 등호 조건에 의해 $1 - y/n < \exp(-y/n)$, $1 + y/n < \exp(y/n)$이다. $1 \le n$이므로 [[power-of-a-real-number]]의 (6)의 (ii)의 둘째 문장에 의해 (i), (ii)의 거듭제곱 부등식이 등호 없이 성립한다. 그러면 $b < \exp(y)$이고 위에서 본 것처럼 $\exp(-y) < b^{-1}$이다. $y = 0$이면 $1 - y/n = 1 + y/n = 1$, $1^n = 1$, $\exp(0) = 1$([[exponential-function]]의 (1))이고 $1^{-1} = 1$이다.

**(2)의 증명.** [[absolute-value]]의 (2), (5)에 의해 $0 \le |x|$이고 $x^2 = |x|\,|x|$이다. [[square-root-exists]]의 (1)에 의해 $0 \le \sqrt{n}$이고 $\sqrt{n}\sqrt{n} = n$이다. $0 \le |x| \le \sqrt{n}$이므로 [[order-properties-of-reals]]의 (7)의 (ii)에 의해 $x^2 \le n$이다. 또 같은 항목의 (5)의 (iii)에 의해 $0 \le x^2$이다. 따라서 $y = x^2$에 (1)의 (i)을 쓰면 (2)가 나온다.

**(3)의 증명.** $0 \le x^2$이므로 $y = x^2$에 (1)의 (ii)를 쓸 수 있다. $1 \le 1 + x^2/n$이므로 $0 < 1 + x^2/n$이고, [[real-power]]의 (2)에 의해 $(1 + x^2/n)^{-n} = \bigl((1 + x^2/n)^n\bigr)^{-1}$이다. 그러므로 (1)의 (ii)의 둘째 부등식이 (3)이다.

**(4)의 증명.** $x \ne 0$이면 [[order-properties-of-reals]]의 (5)의 (i)에 의해 $0 < x^2$이므로, $y = x^2$에 (1)의 (iii)을 쓰면 된다. $x = 0$이면 $x^2 = 0$이고 (1)의 (iii)의 둘째 문장과 [[real-power]]의 (2)에 의해 세 수가 모두 $1$이다.
:::

## 예시와 반례

:::example[$x = 1$에서 $n = 1, 2, 4$]
$x = 1$이면 $\exp(-1) = 0.3678\ldots$입니다. (2)와 (3)의 두 끝은 다음과 같습니다.

| $n$ | $(1 - 1/n)^n$ | $(1 + 1/n)^{-n}$ |
|---|---|---|
| $1$ | $0$ | $1/2$ |
| $2$ | $1/4$ | $4/9 = 0.444\ldots$ |
| $4$ | $81/256 = 0.316\ldots$ | $256/625 = 0.4096$ |

$n$이 커질수록 두 끝이 $\exp(-1)$로 다가가는 모습이 보입니다. 다만 이 항목은 크기의 비교만 말하고 극한은 말하지 않습니다.
:::

:::counterexample[조건 $|x| \le \sqrt{n}$이 없을 때의 예: $n = 2$, $x = 3$]
$n = 2$, $x = 3$이면 $|x| = 3 > \sqrt{2}$이고 $1 - x^2/n = 1 - 9/2 = -7/2$입니다. 그러면
$$
\begin{aligned}
(1 - x^2/n)^n &= \Bigl(-\frac{7}{2}\Bigr)^2 \\
&= \frac{49}{4} > 1 > \exp(-9)
\end{aligned}
$$
이므로 (2)의 부등식이 성립하지 않습니다. $\exp(-9) < 1$은 [[exponential-function]]의 (2)와 $\exp(0) = 1$에서 나옵니다. 증명에서 $1 - y/n \le \exp(-y/n)$은 여전히 참이지만, 왼쪽이 음수라서 제곱하는 단계([[power-of-a-real-number]]의 (6)의 (ii))를 쓸 수 없습니다. $n$이 홀수이면 사정이 다릅니다. 그때 $1 - x^2/n < 0$이면 [[power-of-a-real-number]]의 (5)와 (2)의 (iii)에 의해 $(1 - x^2/n)^n = -(x^2/n - 1)^n < 0 < \exp(-x^2)$이어서 부등식 자체는 성립합니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)의 조건 $|x| \le 1$을 빼도 부등식 $1 - x^2 \le \exp(-x^2)$이 성립하는가?]
성립합니다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)를 $t = -x^2$에 쓰면 모든 실수 $x$에서 $1 - x^2 \le \exp(-x^2)$입니다. 조건은 $n$제곱하는 단계에서만 쓰이는데 $n = 1$이면 그 단계가 없습니다.
:::

:::check[(3)의 $(1 + x^2/n)^{-n} \le 1$에서 등호는 언제 성립하는가?]
정확히 $x = 0$일 때입니다. $x = 0$이면 (4)에 의해 값이 $1$입니다. $x \ne 0$이면 $0 < x^2$이므로 $1 < 1 + x^2/n$이고, [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $1 < (1 + x^2/n)^n$, [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $(1 + x^2/n)^{-n} < 1$입니다.
:::
