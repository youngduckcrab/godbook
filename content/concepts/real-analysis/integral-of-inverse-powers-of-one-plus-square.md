---
title: 1 + t²의 음의 거듭제곱의 이상적분
title_en: Improper Integrals of Negative Powers of 1 + t²
aliases: ["∫₀^∞ (1 + t²)^(−n) dt = W_(2n−2)", (1 + t²)^(−n) 의 적분, integral of (1 + t^2)^(-n)]
kind: lemma
field: real-analysis
msc: ["26A42", "33B10"]
level: undergrad
summary: "자연수 n 과 양의 실수 a 에 대하여 [0, ∞) 위의 (1 + a t²)^(−n) 의 이상적분은 수렴하고 그 값은 W_(2n−2)/√a 이다. 특히 ∫₀^∞ (1 + t²)^(−n) dt = W_(2n−2) 이고, n = 1 이면 π/2 이다. [0, π/2) 위에서 sin θ 를 cos θ 로 나눈 함수로 치환하면 피적분함수가 (cos θ)^(2n−2) 가 된다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, real-power, square-root-exists, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, power-function-is-continuous, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, continuously-differentiable, derivative-and-monotonicity, improper-integral, change-of-variables-in-improper-integrals, improper-and-riemann-integral, oriented-integral, improper-integral-of-nonnegative-function, wallis-integrals]
proof: full
sources:
  - ref: schatz-wallis-probability-integral
    loc: "3. Wallis Integrals, Theorem 3.4 (a)와 그 증명 p.7 (2209.12670.txt 369–403줄), 바로 뒤의 특수한 경우 p.7 (417–422줄), 그 뒤의 식 p.8 (426–431줄)"
    checked: original
    note: "출처 Theorem 3.4 (a)는 n ≥ 1 에서 ∫_0^∞ 1/(1 + x²)ⁿ dx = I_{2n−2} 를 진술한다. 출처의 I_m 은 ∫_0^{π/2} cos^m x dx 로 정한 수이고, 이 사이트의 월리스 적분 항목의 (2)에 의해 W_m 과 같다. 증명은 0 < r < π/2 인 r 마다 [0, r] 위에서 φ(x) = tan x (φ′(x) = sec²x) 로 치환해 ∫_0^r cos^{2n−2} x dx 를 얻고, 'Taking the limit as r approaches π/2 from the left' 로 마친다. 이 항목의 (1)과 같은 진술, 같은 치환이다. 이 항목은 r 을 보내는 단계 대신 이상적분의 치환 정리를 한 번 쓰고, 그 정리의 가정인 '치환 함수가 정의역의 오른쪽 끝에서 ∞ 로 발산한다'를 코사인과 사인의 두 점 차 어림으로 보인다. 출처 417–422줄(p.7)은 n = 1 인 경우 ∫_0^∞ 1/(1 + x²) dx = π/2 를 따로 적는다. (2)의 양의 실수 a 는 출처의 Theorem 3.4 와 그 뒤에 없다. 출처 p.8(426–431줄)은 Theorem 3.1 과 3.4 에서 n ≥ 2 일 때 ∫_0^∞ 1/(1 + x²)ⁿ dx = (π/2)(1/2)(3/4)⋯((2n − 3)/(2n − 2)) 를 적는다. 예시 'n = 3 과 a = 4 의 값' 의 3π/16 은 이 식의 n = 3 인 값이다."
  - ref: lebl-basic-analysis
    loc: "5.5 Improper integrals, Example 5.5.9 p.218"
    checked: original
    note: "출처는 1/(1 + x²) 의 원시함수 arctan 을 써서 두 겹의 극한으로 ∫_{−∞}^{∞} 1/(1 + x²) dx = π 를 계산한다. 이 값은 이 항목의 (1)의 n = 1 인 값 π/2 의 두 배이다."
status: reviewed
added: 2026-12-17
updated: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 월리스 끼우기와 적분 값을 수치로 다시 계산"
---

:::statement
월리스 적분 $W_n$은 [[wallis-integrals|월리스 적분]]의 것이고, 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 양수 $b$의 음의 정수 지수 $b^{-n}$은 [[real-power]]의 것이며, 그 항목의 (2)에 의해 $b^{-n} = (b^n)^{-1}$이다. 국소 적분가능, 이상적분 $\int_0^\infty$와 그 수렴, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이다.

$n$을 자연수, $a$를 양의 실수라 하자. 모든 실수 $t$에서 $0 < 1 + at^2$이므로 $t$에서의 값이 $(1 + at^2)^{-n}$인 함수 $\mathbb{R} \to \mathbb{R}$가 있고, 이 함수는 연속함수이다. 다음이 성립한다.

1. ($a = 1$인 경우) $[0, \infty)$ 위의 $(1 + t^2)^{-n}$의 이상적분은 수렴하고
   $$
   \int_0^\infty (1 + t^2)^{-n}\,dt = W_{2n-2}
   $$
   이다. 특히 $n = 1$이면 값은 $\pi/2$이고, $n = 2$이면 $\pi/4$이다.
2. (양의 실수 $a$) $[0, \infty)$ 위의 $(1 + at^2)^{-n}$의 이상적분은 수렴하고
   $$
   \int_0^\infty (1 + at^2)^{-n}\,dt = \frac{W_{2n-2}}{\sqrt{a}}
   $$
   이다.
:::

:::english
The Wallis integral $W_n$ is that of the entry on Wallis integrals, and the square root $\sqrt{a}$ is that of the entry on the existence of square roots. The negative integer power $b^{-n}$ of a positive number $b$ is that of the entry on real powers, and by (2) of that entry $b^{-n} = (b^n)^{-1}$. Local integrability, the improper integral $\int_0^\infty$ and its convergence, and the convention for larger domains are those of the entry on improper integrals.

Let $n$ be a natural number and $a$ a positive real number. Since $0 < 1 + at^2$ for every real $t$, there is a function $\mathbb{R} \to \mathbb{R}$ whose value at $t$ is $(1 + at^2)^{-n}$, and this function is continuous. The following hold.

1. (The case $a = 1$) The improper integral of $(1 + t^2)^{-n}$ over $[0, \infty)$ converges, and
   $$
   \int_0^\infty (1 + t^2)^{-n}\,dt = W_{2n-2} .
   $$
   In particular, the value is $\pi/2$ for $n = 1$ and $\pi/4$ for $n = 2$.
2. (A positive real $a$) The improper integral of $(1 + at^2)^{-n}$ over $[0, \infty)$ converges, and
   $$
   \int_0^\infty (1 + at^2)^{-n}\,dt = \frac{W_{2n-2}}{\sqrt{a}} .
   $$
:::

## 직관

$t$가 $0$에서 $\infty$까지 움직일 때, $t$를 각 $\theta$에 대한 함수 $\sin\theta / \cos\theta$의 값으로 보면 $\theta$는 $0$에서 $\pi/2$ 바로 앞까지 움직입니다. $\cos\theta$가 $\pi/2$에서 $0$이 되므로 이 몫은 그 근처에서 한없이 커지고, 그래서 끝이 없는 구간 $[0, \infty)$가 끝이 있는 구간 $[0, \pi/2)$로 옮겨집니다.

옮기면 피적분함수가 아주 단순해집니다. $(\cos\theta)^2 + (\sin\theta)^2 = 1$이므로 $1 + t^2$은 $(\cos\theta)^{-2}$이 되고, $dt$는 $(\cos\theta)^{-2}\,d\theta$가 됩니다. 그래서 $(1 + t^2)^{-n}\,dt$는 $(\cos\theta)^{2n}(\cos\theta)^{-2}\,d\theta = (\cos\theta)^{2n-2}\,d\theta$이고, 그 적분은 코사인 꼴로 쓴 월리스 적분 $W_{2n-2}$입니다. $n = 1$이면 지수가 $0$이라 피적분함수가 $1$이고, 적분은 구간의 길이 $\pi/2$입니다.

(2)는 $t$를 $\sqrt{a}\,t$로 바꾸는 일차 치환입니다. $1 + at^2 = 1 + (\sqrt{a}\,t)^2$이므로 그래프를 가로로 $1/\sqrt{a}$배 한 것이고, 넓이도 $1/\sqrt{a}$배가 됩니다.

## 증명

:::idea
$[0, \pi/2)$ 위에서 $\rho(\theta) = \sin\theta\,(\cos\theta)^{-1}$로 치환한다. $\rho$는 순증가하고 $\pi/2$ 쪽 끝에서 $\infty$로 발산하며, $1 + \rho(\theta)^2$과 $\rho'(\theta)$가 모두 $(\cos\theta)^{-2}$이므로 피적분함수가 $(\cos\theta)^{2n-2}$가 된다. (2)는 $t$를 $\sqrt{a}\,t$로 바꾸는 일차 치환이다.
:::

:::hint
$\rho$가 $\infty$로 발산한다는 것은 $\theta$가 $\pi/2$에 가까울 때 $\cos\theta$가 $\pi/2 - \theta$ 이하이고 $\sin\theta$가 $3/4$ 이상이라는 두 어림으로 보일 수 있습니다. 둘 다 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)의 두 점 차 어림에서 나옵니다.
:::

:::proof
"치환 (1)"처럼 쓴 것은 [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 번호이고, "월리스 (2)"는 [[wallis-integrals|월리스 적분]]의 번호, "원주율 (4)"는 [[definition-of-pi|원주율]]의 번호, "코사인과 사인 (4)"는 [[cosine-and-sine|코사인과 사인]]의 번호, "도함수 (1)"은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 번호이다. 이 증명에서 $I = [0, \pi/2)$로 두고, 함수 $\rho$는 이 증명 안에서만 쓰는 이름이다.

**피적분함수의 연속.** 실수 $a > 0$에 대하여 $u_a(t) = 1 + at^2$으로 정한 $u_a : \mathbb{R} \to \mathbb{R}$는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고, $at^2 \ge 0$이므로 모든 $t$에서 $1 \le u_a(t)$이다. [[power-function-is-continuous|거듭제곱 함수와 제곱근 함수의 연속]]의 (1)과 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $t$에서의 값이 $u_a(t)^n$인 함수는 연속함수이고, [[power-of-a-real-number]]의 (6)의 (i)에 의해 그 값은 양수이다. 연속함수의 합·곱·몫의 (3)에 의해 그 역수, 곧 $f_a(t) = (u_a(t)^n)^{-1} = (1 + at^2)^{-n}$으로 정한 $f_a : \mathbb{R} \to \mathbb{R}$는 연속함수이다. 연속이므로 $f_a$는 $[0, \infty)$에서 국소 적분가능하다([[improper-integral|이상적분]]의 (1)의 (iii)).

**$I$ 위의 함수 $\rho$.** $\theta \in I$이면 $0 \le \theta < \pi/2$이므로 원주율 (2)의 (ii)에 의해 $0 < \cos\theta$이다. 그래서
$$
\rho(\theta) = \sin\theta\,(\cos\theta)^{-1}
$$
로 정한 $\rho : I \to \mathbb{R}$가 있다. 이 함수에 대하여 다음 네 가지를 보인다.

(가) $\rho$는 연속미분가능하고 $\rho'(\theta) = \bigl((\cos\theta)^2\bigr)^{-1}$이다. 도함수 (1)에 의해 $\cos$와 $\sin$은 미분가능하고 도함수 $-\sin$, $\cos$가 연속이므로 $\mathbb{R}$ 위에서 연속미분가능하고, [[continuously-differentiable]]의 (2)에 의해 $I$로의 제한도 그렇다. $I$에서 $\cos\theta \ne 0$이므로 같은 항목의 (6)의 몫의 꼴에 의해 $\rho$는 연속미분가능하고
$$
\begin{aligned}
\rho'(\theta) &= \bigl(\cos\theta\cos\theta \\
&\qquad - \sin\theta\,(-\sin\theta)\bigr) \\
&\quad \cdot \bigl((\cos\theta)^2\bigr)^{-1} \\
&= \frac{(\cos\theta)^2 + (\sin\theta)^2}{(\cos\theta)^2} \\
&= \bigl((\cos\theta)^2\bigr)^{-1}
\end{aligned}
$$
이다. 마지막 등호는 코사인과 사인 (4)의 $(\cos\theta)^2 + (\sin\theta)^2 = 1$이다.

(나) 같은 등식에서
$$
\begin{aligned}
1 + \rho(\theta)^2 &= \frac{(\cos\theta)^2 + (\sin\theta)^2}{(\cos\theta)^2} \\
&= \bigl((\cos\theta)^2\bigr)^{-1}
\end{aligned}
$$
이다.

(다) $\rho(0) = 0$이고 $\rho$는 순증가이다. 코사인과 사인 (2)에 의해 $\sin 0 = 0$이므로 $\rho(0) = 0$이다. (가)의 $\rho'(\theta)$는 양수 $(\cos\theta)^2$의 역수이므로 양수이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\rho$는 순증가이다.

(라) $\rho$는 $I$의 오른쪽 끝에서 $\infty$로 발산한다. 실수 $M$이 주어졌다고 하고 $M' = \max\{M, 1\}$([[absolute-value]]의 두 수의 최대), $r = \pi/2 - (4M')^{-1}$로 두자. $1 \le M'$이므로 $0 < (4M')^{-1} \le 1/4$이고, 원주율 (4)에 의해 $1 < \pi/2$이므로 $0 < r < \pi/2$, 곧 $r \in I$이다. $r \le \theta$인 $I$의 원소 $\theta$를 잡고 $h = \pi/2 - \theta$로 두면 $0 < h \le (4M')^{-1} \le 1/4$이다. 원주율 (1)과 (3)의 (ii)에 의해 $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$이므로, 도함수 (3)의 두 점 차 어림에 의해
$$
\begin{aligned}
\cos\theta &= |\cos\theta - \cos(\pi/2)| \le h, \\
1 - \sin\theta &\le |\sin\theta - \sin(\pi/2)| \le h
\end{aligned}
$$
이다. 첫 줄의 등호는 $0 < \cos\theta$이기 때문이다. 따라서 $\sin\theta \ge 1 - h \ge 3/4$이고, $0 < \cos\theta \le h$에서 $h^{-1} \le (\cos\theta)^{-1}$이므로($\cos\theta < h$이면 [[order-properties-of-reals]]의 (6)의 (ii)에 의해, $\cos\theta = h$이면 두 역수가 같으므로)
$$
\begin{aligned}
\rho(\theta) &\ge \tfrac{3}{4}\,h^{-1} \\
&\ge \tfrac{3}{4} \cdot 4M' = 3M'
\end{aligned}
$$
이다. $0 < M'$이므로 $M \le M' < 3M'$이고, 곧 $M < \rho(\theta)$이다. $M$은 아무 실수였으므로 [[improper-integral|이상적분]]의 정의에 의해 $\rho$는 $I$의 오른쪽 끝에서 $\infty$로 발산한다.

**1의 증명.** 치환 (1)을 그 항목의 $a$, $b$, $c$, $d$를 각각 $0$, $\infty$, $0$, $\pi/2$로 하여 쓴다. 곧 $J = [0, \infty)$, $I = [0, \pi/2)$이고, 치환 함수는 $\rho$이며, 피적분함수는 $f_1$의 $J$로의 제한이다. (가), (다), (라)가 그 가정이고 $f_1$은 연속이다. 따라서 $\int_0^\infty f_1$이 수렴하는 것은 정확히 $\theta$에서의 값이 $f_1(\rho(\theta))\,\rho'(\theta)$인 함수 $I \to \mathbb{R}$의 이상적분이 수렴할 때이고, 그때 두 값은 같다.

그 함수를 계산한다. $c_\theta = (\cos\theta)^2$으로 두면 $0 < c_\theta$이고, (나)에 의해 $1 + \rho(\theta)^2 = c_\theta^{-1}$이다. [[power-of-a-real-number]]의 (3)에 의해 $(c_\theta^{-1})^n = (c_\theta^n)^{-1}$이고, 같은 항목의 (2)의 (ii)에 의해 $c_\theta^n = (\cos\theta)^{2n}$이므로
$$
\begin{aligned}
f_1(\rho(\theta)) &= \bigl((c_\theta^{-1})^n\bigr)^{-1} \\
&= \bigl(((\cos\theta)^{2n})^{-1}\bigr)^{-1} \\
&= (\cos\theta)^{2n}
\end{aligned}
$$
이다. $n \ge 1$이므로 $2n - 2 \ge 0$이고, 같은 항목의 (2)의 (i)에 의해 $(\cos\theta)^{2n} = (\cos\theta)^{2n-2}\,c_\theta$이다. (가)의 $\rho'(\theta) = c_\theta^{-1}$을 곱하면
$$
f_1(\rho(\theta))\,\rho'(\theta) = (\cos\theta)^{2n-2}
$$
이다. 곧 그 함수는 $\theta$에서의 값이 $(\cos\theta)^{2n-2}$인 함수 $g : \mathbb{R} \to \mathbb{R}$의 $I$로의 제한이다.

월리스 (1)에 의해 $g$는 $[0, \pi/2]$에서 리만 적분가능하다. [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)의 (i)에 의해 $g|_I$의 이상적분은 수렴하고 그 값은 $[0, \pi/2]$ 위의 리만 적분이며, 월리스 (2)를 $2n - 2 \ge 0$에 쓰면 그 값은 $W_{2n-2}$이다. 앞 문단에 의해 $\int_0^\infty f_1$도 수렴하고
$$
\int_0^\infty (1 + t^2)^{-n}\,dt = W_{2n-2}
$$
이다. $n = 1$이면 월리스 (1)에 의해 $W_0 = \pi/2$이다. $n = 2$이면 월리스 (4)를 $2$에 써서 $2W_2 = W_0$이므로 $W_2 = \pi/4$이다.

**2의 증명.** [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $m = \sqrt{a}$는 양수이다. 치환 (3)을 그 항목의 $m$, $k$, $a$, $b$를 각각 $\sqrt{a}$, $0$, $0$, $\infty$로 하고 $f$를 $f_1$의 $[0, \infty)$로의 제한으로 하여 쓰면, 그 항목의 $c$, $d$는 $0$, $\infty$이다. (1)에 의해 $\int_0^\infty f_1$이 수렴하므로, $t$에서의 값이 $f_1(\sqrt{a}\,t)$인 함수의 $[0, \infty)$ 위의 이상적분도 수렴하고
$$
\int_0^\infty f_1 = \sqrt{a}\int_0^\infty f_1(\sqrt{a}\,t)\,dt
$$
이다. $(\sqrt{a}\,t)^2 = \sqrt{a}\sqrt{a}\,t^2 = at^2$이므로 $f_1(\sqrt{a}\,t) = (1 + at^2)^{-n} = f_a(t)$이다. 양변에 $(\sqrt{a})^{-1}$을 곱하면
$$
\int_0^\infty (1 + at^2)^{-n}\,dt = \frac{W_{2n-2}}{\sqrt{a}}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[n = 3 과 a = 4 의 값]
(1)을 $n = 3$에 쓰면 $\int_0^\infty (1 + t^2)^{-3}\,dt = W_4$입니다. [[wallis-integrals|월리스 적분]]의 (4)를 $4$에 쓰면 $4W_4 = 3W_2$이고 $W_2 = \pi/4$이므로 $W_4 = 3\pi/16$입니다. 따라서
$$
\int_0^\infty \frac{dt}{(1 + t^2)^3} = \frac{3\pi}{16}
$$
입니다.

(2)를 $n = 1$, $a = 4$에 쓰면 $\sqrt{4} = 2$이므로 $\int_0^\infty (1 + 4t^2)^{-1}\,dt = W_0/2 = \pi/4$입니다. 가로로 절반으로 줄인 그래프라 넓이도 (1)의 $\pi/2$의 절반입니다.
:::

:::counterexample[n = 0 이면 이상적분이 ∞ 로 발산한다]
진술은 $n$을 자연수로 둡니다. $n = 0$이면 $(1 + t^2)^0 = 1$이므로 피적분함수는 값이 $1$인 상수함수이고, $0 < x$이면 $\int_0^x 1\,dt = x$입니다([[oriented-integral]]의 (4)). 이 값들의 집합은 위로 유계가 아니므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 이상적분은 $\infty$로 발산합니다. 식 $W_{2n-2}$도 $n = 0$이면 첨자가 $-2$라 뜻이 없습니다. 증명에서는 $2n - 2 \ge 0$이 $(\cos\theta)^{2n}$에서 $(\cos\theta)^2$을 떼어 내는 단계에 쓰였습니다.
:::

## 확인 질문

:::check[증명의 함수 ρ 를 닫힌구간 [0, π/2] 위에서 정의할 수 없는 까닭은 무엇인가?]
[[definition-of-pi|원주율]]의 (1)에 의해 $\cos(\pi/2) = 0$이므로 $\theta = \pi/2$에서는 $\sin\theta$를 $\cos\theta$로 나눌 수 없습니다. 증명의 (라)가 보이듯 $\rho$는 $\pi/2$ 쪽 끝에서 $\infty$로 발산하므로 $\rho(I) = [0, \infty)$이고, $t$ 쪽 적분의 구간에 끝이 없는 것과 $\theta$ 쪽 구간에서 $\pi/2$가 빠진 것이 서로 맞물립니다. $\theta$ 쪽에서는 피적분함수 $(\cos\theta)^{2n-2}$가 $\pi/2$에서도 정의되므로, 이상적분이 리만 적분과 같아집니다.
:::

:::check[(2)에서 n = 1, a = 1/4 이면 적분값은 얼마인가?]
$\sqrt{1/4} = 1/2$이므로 값은 $W_0/(1/2) = 2 \cdot \pi/2 = \pi$입니다. $1 + t^2/4$는 $1 + t^2$의 그래프를 가로로 $2$배 늘인 것이라 넓이도 $2$배입니다.
:::
