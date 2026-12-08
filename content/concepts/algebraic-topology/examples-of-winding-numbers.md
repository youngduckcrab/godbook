---
title: 감는 수의 예
title_en: Examples of Winding Numbers
aliases: [감는 수 계산의 예, 8자 꼴 연속 경로의 감는 수, 타원을 도는 연속 경로의 감는 수, examples of winding numbers, winding number of a figure eight]
kind: proposition
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 반지름 2 인 원을 따라 z² − 1 의 값을 따라가는 닫힌 연속 경로는 0 둘레를 두 번 돈다. 타원 꼴로 도는 연속 경로 (3η_1 + η_{-1})/2 는 절댓값이 1 보다 작은 점 둘레를 한 번 돌고 절댓값이 2 보다 큰 점 둘레는 돌지 않는다. 1 둘레를 한 번, −1 둘레를 거꾸로 한 번 도는 8자 꼴 연속 경로의 감는 수는 1 에서 1, −1 에서 −1 이다.
requires: [set, function, real-number-arithmetic, order-properties-of-reals, interval, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-triangle-inequality, continuity-of-complex-operations, circle-from-interval, continuous-path, fundamental-group-of-circle, winding-number, properties-of-winding-number, dog-on-a-leash, winding-number-as-integral]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.2 소절 Rouché’s theorem, Example 5.4.4 (p.141); 4.1절 The logarithm and the winding number, 4.1.2 소절 Winding numbers, Proposition 4.1.3 과 Figure 4.3 (p.95)"
    checked: original
    note: "출처 Example 5.4.4 는 P(z) = zⁿ + 1 을 먼저 반지름 1 − ε 인 원 위에서 상수 1 과 비교하고, 이어 zⁿ 과 반지름 1 + ε 인 원 위에서 비교해 |P(z) − zⁿ| = 1 < |zⁿ| 이므로 Rouché 로 영점의 개수가 같다고 한다. 이 항목의 (1)은 n = 2, 상수 −1, 반지름 2 인 원 위에서 같은 비교로 감는 수를 구하는 같은 발상이다. 출처 Proposition 4.1.3 은 감는 수가 ℂ ∖ Γ 의 유계가 아닌 성분에서 0 이라는 것을 포함하고, (2)의 (ii)와 (3)의 (ii)가 그 경우이다. 출처 Figure 4.3 은 한 순환의 감는 수가 ℂ ∖ Γ 의 성분마다 0, 1, −1, −2 로 부호가 다른 값을 갖는 그림이고, (3)의 8자 꼴이 두 고리에서 1 과 −1 을 갖는 것과 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Example roucheexample, source/sec_argprinc.ptx:212–248"
    checked: original
    note: "출처 Example roucheexample 은 z⁵ + z⁴ + z³ + z² + z + 1 을 반지름 2 인 원 위에서 z⁵ 와 비교해(|z⁴ + z³ + z² + z + 1| ≤ 31 < 32 = |z⁵|) 근이 모두 원 안에 있다는 것을 보인다. 이 항목의 (1)은 반지름 2 인 원 위에서 최고차항과 비교하는 같은 발상을 z² − 1 에 쓴 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]]의 것이다. 연속 경로, 그 상, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 닫힌 연속 경로 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]], 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 연속 경로의 합, 상수배, 거듭제곱은 [[properties-of-winding-number|감는 수의 성질]]에서처럼 값마다 정한 함수이고, $\eta_n$은 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 본다.

다음이 성립한다.

1. (반지름 $2$인 원 위의 $z^2 - 1$) $\delta(t) = (2\eta_1(t))^2 - 1$로 정한 $\delta$는 $\delta(0) = \delta(1)$인 $\mathbb{C}$의 연속 경로이고, 모든 $t$에서 $\delta(t) = 4\eta_2(t) - 1$이며 $|\delta(t)| \le 5$이다. $0$은 $\delta$의 상에 들지 않고 $W(\delta, 0) = 2$이다. $|b| > 5$인 복소수 $b$에서 $W(\delta, b) = 0$이다.
2. (타원 꼴) $\xi = \tfrac{3}{2}\eta_1 + \tfrac{1}{2}\eta_{-1}$, 곧 $\xi(t) = \tfrac{3}{2}\eta_1(t) + \tfrac{1}{2}\eta_{-1}(t)$로 정한 $\xi$는 $\xi(0) = \xi(1)$인 $\mathbb{C}$의 연속 경로이고 모든 $t$에서 $1 \le |\xi(t)| \le 2$이다.
   - (i) $|b| < 1$인 복소수 $b$는 $\xi$의 상에 들지 않고 $W(\xi, b) = 1$이다.
   - (ii) $|b| > 2$인 복소수 $b$는 $\xi$의 상에 들지 않고 $W(\xi, b) = 0$이다.
3. (8자 꼴) $\gamma_1 = 1 - \eta_1$, $\gamma_2 = -1 + \eta_{-1}$, 곧 $\gamma_1(t) = 1 - \eta_1(t)$, $\gamma_2(t) = -1 + \eta_{-1}(t)$로 두면 $\gamma_1$, $\gamma_2$는 $0$에서의 $\mathbb{C}$의 닫힌 연속 경로이고, $\sigma = \gamma_1 \ast \gamma_2$는 $0$에서의 닫힌 연속 경로이며 모든 $t$에서 $|\sigma(t)| \le 2$이다. $0$은 $\sigma$의 상에 든다. 또
   - (i) $1$과 $-1$은 $\sigma$의 상에 들지 않고 $W(\sigma, 1) = 1$, $W(\sigma, -1) = -1$이다.
   - (ii) $|b| > 2$인 복소수 $b$에서 $W(\sigma, b) = 0$이다.
:::

:::english
Complex numbers, the field operations of $\mathbb{C}$, the convention of writing real numbers in place of complex numbers, the modulus and powers are as in their entries. Paths, their images and concatenations $\gamma \ast \delta$ are as in the entry on continuous paths; the loops $\eta_n$ are as in the entry on the fundamental group of the circle and the winding number $W(\gamma, a)$ as in the entry on the winding number. Sums, constant multiples and powers of paths are defined value by value, as in the entry on properties of the winding number, and $\eta_n$ is regarded as a path in $\mathbb{C}$ with all values in $\mathbb{T} \subseteq \mathbb{C}$.

Then the following hold.

1. ($z^2 - 1$ on the circle of radius $2$) The function $\delta$ given by $\delta(t) = (2\eta_1(t))^2 - 1$ is a path in $\mathbb{C}$ with $\delta(0) = \delta(1)$; for all $t$, $\delta(t) = 4\eta_2(t) - 1$ and $|\delta(t)| \le 5$. The point $0$ is not in the image of $\delta$ and $W(\delta, 0) = 2$. For complex $b$ with $|b| > 5$, $W(\delta, b) = 0$.
2. (An ellipse) The function $\xi = \tfrac{3}{2}\eta_1 + \tfrac{1}{2}\eta_{-1}$, that is $\xi(t) = \tfrac{3}{2}\eta_1(t) + \tfrac{1}{2}\eta_{-1}(t)$, is a path in $\mathbb{C}$ with $\xi(0) = \xi(1)$, and $1 \le |\xi(t)| \le 2$ for all $t$.
   - (i) A complex number $b$ with $|b| < 1$ is not in the image of $\xi$ and $W(\xi, b) = 1$.
   - (ii) A complex number $b$ with $|b| > 2$ is not in the image of $\xi$ and $W(\xi, b) = 0$.
3. (A figure eight) Let $\gamma_1 = 1 - \eta_1$ and $\gamma_2 = -1 + \eta_{-1}$, that is $\gamma_1(t) = 1 - \eta_1(t)$ and $\gamma_2(t) = -1 + \eta_{-1}(t)$. Then $\gamma_1$ and $\gamma_2$ are loops in $\mathbb{C}$ at $0$, $\sigma = \gamma_1 \ast \gamma_2$ is a loop at $0$, and $|\sigma(t)| \le 2$ for all $t$. The point $0$ lies in the image of $\sigma$. Moreover:
   - (i) $1$ and $-1$ are not in the image of $\sigma$, and $W(\sigma, 1) = 1$, $W(\sigma, -1) = -1$.
   - (ii) For complex $b$ with $|b| > 2$, $W(\sigma, b) = 0$.
:::

## 직관

감는 수를 계산할 때 들어올림을 직접 찾는 일은 드뭅니다. 대신 이미 아는 연속 경로와 비교합니다. (1)에서는 $4\eta_2 - 1$이 $4\eta_2$에서 늘 $1$만큼 떨어져 있고 $4\eta_2$는 원점에서 $4$만큼 떨어져 있으므로, 목줄 보조정리로 $4\eta_2$의 감는 수 $2$를 그대로 가져옵니다. (2)의 타원도 반지름 $\tfrac{3}{2}$인 원에서 $\tfrac{1}{2}$ 이하로 떨어져 있어서 원 안쪽 깊숙한 점에서는 원의 감는 수를 가져옵니다.

(3)의 8자 꼴은 감는 수가 점마다 다를 수 있다는 것을 보여 줍니다. 오른쪽 원은 시계 반대 방향으로, 왼쪽 원은 시계 방향으로 돌므로 오른쪽 원 안의 점 $1$에서는 $1$, 왼쪽 원 안의 점 $-1$에서는 $-1$입니다. 두 원이 만나는 점 $0$은 상 위에 있어서 거기서는 감는 수를 정하지 않습니다.

## 증명

:::proof
아래에서 "성질 (1)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호, "목줄 (3)"은 [[dog-on-a-leash|목줄 보조정리]]의 번호, "절댓값 (3)"은 [[modulus-of-complex-number]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "삼각부등식 (2)"는 [[complex-triangle-inequality|복소수의 삼각부등식]]의 번호이다. [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 모든 정수 $n$에서 $\eta_n$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고, [[continuous-path]]의 (5)에 의해 $\mathbb{C}$의 연속 경로이기도 하며, 모든 $t$에서 $|\eta_n(t)| = 1$이다.

**(1).** [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_2 = \eta_1^2$이므로 [[power-of-a-complex-number]]의 (3)의 (i)에 의해 $(2\eta_1(t))^2 = 4\eta_1(t)^2 = 4\eta_2(t)$이고 $\delta(t) = 4\eta_2(t) - 1$이다. 연산 (2), (3)에 의해 $\delta$는 연속이고 $\delta(0) = 4 - 1 = \delta(1)$이다. 삼각부등식 (2)와 절댓값 (3)에 의해 $|\delta(t)| \le 4 + 1 = 5$이다.

$f = 4\eta_2$와 $-1$의 상수 연속 경로 $g$에서 모든 $t$에서 $|g(t)| = 1 < 4 = |f(t)|$이므로, 목줄 (3)에 의해 $0$은 $\delta = f + g$의 상에 들지 않고 $W(\delta, 0) = W(4\eta_2, 0)$이다. 성질 (5)의 (ii)를 $c = 0$, $r = 4$, $n = 2$에 쓰면 $W(4\eta_2, 0) = W(0 + 4\eta_2, 0) = 2$이다. $|b| > 5$이면 모든 $t$에서 $|\delta(t)| \le 5 < |b|$이므로 성질 (8)에 의해 $W(\delta, b) = 0$이다.

**(2).** 연산 (2), (3)에 의해 $\xi$는 연속이고 $\xi(0) = \tfrac{3}{2} + \tfrac{1}{2} = \xi(1)$이다. $\gamma = \tfrac{3}{2}\eta_1$로 두면 모든 $t$에서 절댓값 (3)에 의해 $|\xi(t) - \gamma(t)| = \tfrac{1}{2}|\eta_{-1}(t)| = \tfrac{1}{2}$이고 $|\gamma(t)| = \tfrac{3}{2}$이다. 삼각부등식 (2)와 (4)에 의해 $1 = \tfrac{3}{2} - \tfrac{1}{2} \le |\xi(t)| \le \tfrac{3}{2} + \tfrac{1}{2} = 2$이다.

(i) $|b| < 1$이라 하자. 삼각부등식 (4)에 의해 모든 $t$에서 $|\gamma(t) - b| \ge \tfrac{3}{2} - |b| > \tfrac{1}{2} = |\xi(t) - \gamma(t)|$이므로 $b$는 $\gamma$의 상에 들지 않고, 목줄 (2)에 의해 $b$는 $\xi$의 상에 들지 않으며 $W(\xi, b) = W(\gamma, b)$이다. $|b - 0| < \tfrac{3}{2}$이므로 [[winding-number-as-integral|감는 수와 경로 적분]]의 (3)의 (i)을 중심 $0$, 반지름 $\tfrac{3}{2}$에 쓰면 $W(0 + \tfrac{3}{2}\eta_1, b) = 1$이다. 곧 $W(\xi, b) = 1$이다.

(ii) $|b| > 2$이면 모든 $t$에서 $|\xi(t)| \le 2 < |b|$이므로 성질 (8)에 의해 $b$는 상에 들지 않고 $W(\xi, b) = 0$이다.

**(3).** 연산 (2), (3)에 의해 $\gamma_1$, $\gamma_2$는 연속이고 $\gamma_1(0) = 1 - 1 = 0 = \gamma_1(1)$, $\gamma_2(0) = -1 + 1 = 0 = \gamma_2(1)$이다. [[continuous-path]]의 (3)에 의해 $\sigma$는 $0$에서 $0$으로 가는 연속 경로이고 그 상은 두 상의 합집합이다. $\sigma(0) = 0$이므로 $0$은 상에 든다. 삼각부등식 (2)에 의해 $|\gamma_1(t)| \le 2$, $|\gamma_2(t)| \le 2$이므로 $\sigma$의 모든 값의 절댓값은 $2$ 이하이다.

(i) 성질 (1)을 $\gamma = \eta_1$, 점 $0$, $c = -1$, $b = 1$에 쓰면 $1 = (-1) \cdot 0 + 1$은 $\gamma_1$의 상에 들지 않고 $W(\gamma_1, 1) = W(\eta_1, 0) = 1$이다(성질 (5)의 (ii)). 모든 $t$에서 $|\eta_1(t)| = 1 < 2$이므로 성질 (8)에 의해 $2$는 $\eta_1$의 상에 들지 않고 $W(\eta_1, 2) = 0$이다. 같은 성질 (1)을 점 $2$에 쓰면 $(-1) \cdot 2 + 1 = -1$이므로 $-1$은 $\gamma_1$의 상에 들지 않고 $W(\gamma_1, -1) = W(\eta_1, 2) = 0$이다. 같은 까닭으로 $2$는 $\eta_{-1}$의 상에 들지 않고 $W(\eta_{-1}, 2) = 0$이다. 성질 (1)을 $\gamma = \eta_{-1}$, $c = 1$, $b = -1$과 점 $0$, $2$에 쓰면 $-1$과 $1$은 $\gamma_2$의 상에 들지 않고 $W(\gamma_2, -1) = W(\eta_{-1}, 0) = -1$(성질 (5)의 (ii)), $W(\gamma_2, 1) = W(\eta_{-1}, 2) = 0$이다. 성질 (3)에 의해
$$
\begin{aligned}
W(\sigma, 1) &= W(\gamma_1, 1) + W(\gamma_2, 1) \\
&= 1 + 0, \\
W(\sigma, -1) &= W(\gamma_1, -1) \\
&\quad + W(\gamma_2, -1) \\
&= 0 - 1
\end{aligned}
$$
이다.

(ii) $|b| > 2$이면 모든 $t$에서 $|\sigma(t)| \le 2 < |b|$이므로 성질 (8)에 의해 $W(\sigma, b) = 0$이다.
:::

## 예시와 반례

:::example[8자 꼴의 오른쪽 원만 거꾸로 바꾼 연속 경로]
(3)에서 $\gamma_1$ 대신 $\gamma_1^-$을 쓰면 [[properties-of-winding-number|감는 수의 성질]]의 (3)에 의해 $W(\gamma_1^-, 1) = -W(\gamma_1, 1) = -1$이고 $W(\gamma_1^-, -1) = -W(\gamma_1, -1) = 0$입니다. 따라서 $\gamma_1^- \ast \gamma_2$의 감는 수는 $1$에서 $-1 + 0 = -1$, $-1$에서 $0 - 1 = -1$로, 두 점에서 같습니다.
:::

## 확인 질문

:::check[(3)의 $\sigma$에서 $W(\sigma, 0)$은 정해지는가?]
정해지지 않습니다. $\sigma(0) = \gamma_1(0) = 0$이어서 $0$이 $\sigma$의 상에 들므로 [[winding-number|감는 수]]의 가정 "$a$가 상에 들지 않는다"가 깨집니다.
:::

:::check[$\eta_1^3\,\eta_{-1}$의 $0$ 둘레의 감는 수는 무엇인가?]
$2$입니다. [[properties-of-winding-number|감는 수의 성질]]의 (4)와 (5)의 (ii)에 의해 $W(\eta_1^3\eta_{-1}, 0) = 3W(\eta_1, 0) + W(\eta_{-1}, 0) = 3 - 1 = 2$입니다. 실제로 [[fundamental-group-of-circle|원의 기본군]]의 (1)의 $\eta_n = \eta_1^n$으로 $\eta_1^3\eta_{-1} = \eta_1^2 = \eta_2$입니다.
:::
