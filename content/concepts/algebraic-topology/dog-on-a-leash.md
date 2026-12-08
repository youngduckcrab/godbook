---
title: 목줄 보조정리
title_en: Dog-on-a-Leash Lemma
aliases: [개와 목줄 보조정리, 목줄 정리, 감는 수의 섭동, dog on a leash, dog-walking lemma, leash lemma]
kind: theorem
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 복소평면의 두 닫힌 연속 경로 γ, δ 와 점 a 에 대하여 모든 t 에서 δ(t) 와 γ(t) 사이의 거리가 a 에서 γ(t) 까지의 거리와 a 에서 δ(t) 까지의 거리의 합보다 작으면, a 는 두 경로 위에 있지 않고 두 감는 수는 같다. 특히 δ(t) 가 늘 γ(t) 와 a 사이의 거리보다 가까이 있으면 감는 수가 같고, |g(t)| < |f(t)| 이면 f + g 와 f 의 0 둘레의 감는 수가 같다.
requires: [set, function, real-number-arithmetic, circle-from-interval, fundamental-group-of-circle, order-properties-of-reals, interval, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, continuity-of-complex-operations, principal-logarithm, topological-space, continuous-map, continuous-path, winding-number, properties-of-winding-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.4절 Counting zeros and poles, 5.4.2 소절 Rouché’s theorem, Corollary 5.4.3 (p.139), 그 뒤 문단과 Figure 5.3 과 Rouché 의 증명 (p.140), Example 5.4.4 (p.141)"
    checked: original
    note: "출처 Corollary 5.4.3(Rouché)은 정칙함수 f, g 가 순환 Γ 위에서 |f(z) − g(z)| < |f(z)| + |g(z)| 를 만족하면 V 안의 영점의 개수가 같다는 것이고, 출처는 이 대칭 꼴이 Estermann(1962)의 것이며 고전적인 꼴은 |f(z) − g(z)| < |f(z)| 라고 적는다. 그 뒤 문단은 고전적인 꼴을 나무 둘레를 도는 주인(f(z))과 목줄에 매인 개(g(z))로 설명하고(Figure 5.3), 증명은 φ = f/g 가 Γ 위에서 닫힌집합 (−∞, 0] 을 피하므로 Log∘φ 가 φ′/φ 의 원시함수라는 것과 편각 원리로 한다. 이 항목의 (1)은 영점의 개수 대신 감는 수에 대한 대칭 꼴이고, (2)가 목줄 꼴이다. 이 항목의 증명도 몫 (δ − a)/(γ − a) 가 0 과 음의 실수를 피한다는 같은 발상을 쓰고, 경로 적분 대신 감는 수의 성질의 (6)과 (4)로 마친다. 이 항목의 이름 '목줄 보조정리'는 출처의 dog on a leash 설명에서 왔다. 확인 질문 '$\\delta = \\eta_2 + \\tfrac{1}{2}$의 $0$ 둘레의 감는 수는 무엇인가?'는 출처 Example 5.4.4(p.141)의 둘째 부분이 반지름 1 + ε 인 원 위에서 |P(z) − zⁿ| = 1 < |zⁿ| 으로 zⁿ + 1 을 zⁿ 과 견주는 것과 같은 발상(zⁿ 에 크기가 더 작은 상수를 더한다)이다."
  - ref: beck-first-course-complex-analysis
    loc: "Argument Principle and Rouché's Theorem 절, Theorem rouche 와 그 증명, source/sec_argprinc.ptx:191–206, 249–284"
    checked: original
    note: "출처 Theorem rouche 는 |f(z)| > |g(z)| 를 경로 위에서 가정해 Z(f + g, γ) = Z(f, γ) 를 진술하고, 증명은 |g/f| < 1 이므로 1 + g/f 가 경로 위에서 ℝ_{≤0} 을 피해 Log(1 + g/f) 가 정해진다는 것으로 한다. 이 항목의 (3)이 같은 꼴을 감는 수로 진술한 것이고, 증명의 몫 h = (f + g)/f = 1 + g/f 가 출처의 1 + g/f 와 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $0$과 음의 실수를 뺀 평면 $\Omega$는 [[principal-logarithm|주 로그]]의 것이다. 연속 경로와 그 상은 [[continuous-path]]의 것이고, 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이다. 연속 경로의 합, 곱, 몫, 상수배는 [[properties-of-winding-number|감는 수의 성질]]에서처럼 값마다 정한 함수이다.

아래에서 $\gamma$, $\delta$는 $\gamma(0) = \gamma(1)$, $\delta(0) = \delta(1)$인 $\mathbb{C}$의 연속 경로이고 $a$는 복소수이다. 다음이 성립한다.

1. (대칭 꼴) 모든 $t \in [0, 1]$에서
   $$
   \begin{aligned}
   &|\delta(t) - \gamma(t)| \\
   &\quad < |\gamma(t) - a| + |\delta(t) - a|
   \end{aligned}
   $$
   이면 $a$는 $\gamma$의 상에도 $\delta$의 상에도 들지 않고 $W(\delta, a) = W(\gamma, a)$이다.
2. (목줄 꼴) $a$가 $\gamma$의 상에 들지 않고 모든 $t \in [0, 1]$에서 $|\delta(t) - \gamma(t)| < |\gamma(t) - a|$이면 (1)의 가정이 성립한다. 따라서 $a$는 $\delta$의 상에 들지 않고 $W(\delta, a) = W(\gamma, a)$이다.
3. (작은 더하기) $f$, $g$가 $f(0) = f(1)$, $g(0) = g(1)$인 $\mathbb{C}$의 연속 경로이고 모든 $t \in [0, 1]$에서 $|g(t)| < |f(t)|$이면, $0$은 $f$의 상에도 $f + g$의 상에도 들지 않고 $W(f + g, 0) = W(f, 0)$이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in the entry on the modulus. The plane $\Omega$ with $0$ and the negative reals removed is as in the entry on the principal logarithm. Paths and their images are as in the entry on continuous paths, and the winding number $W(\gamma, a)$ as in the entry on the winding number. Sums, products, quotients and constant multiples of paths are the functions defined value by value, as in the entry on properties of the winding number.

Below, $\gamma$ and $\delta$ are paths in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ and $\delta(0) = \delta(1)$, and $a$ is a complex number. Then the following hold.

1. (Symmetric form) If for all $t \in [0, 1]$
   $$
   \begin{aligned}
   &|\delta(t) - \gamma(t)| \\
   &\quad < |\gamma(t) - a| + |\delta(t) - a|,
   \end{aligned}
   $$
   then $a$ lies in neither the image of $\gamma$ nor the image of $\delta$, and $W(\delta, a) = W(\gamma, a)$.
2. (Leash form) If $a$ does not lie in the image of $\gamma$ and $|\delta(t) - \gamma(t)| < |\gamma(t) - a|$ for all $t \in [0, 1]$, then the hypothesis of (1) holds. Hence $a$ does not lie in the image of $\delta$ and $W(\delta, a) = W(\gamma, a)$.
3. (Small perturbation) If $f$, $g$ are paths in $\mathbb{C}$ with $f(0) = f(1)$, $g(0) = g(1)$ and $|g(t)| < |f(t)|$ for all $t \in [0, 1]$, then $0$ lies in neither the image of $f$ nor that of $f + g$, and $W(f + g, 0) = W(f, 0)$.
:::

## 직관

사람이 나무 둘레를 걷고 개가 목줄에 매여 따라 걷는다고 생각합시다. 나무는 $a$, 사람은 $\gamma(t)$, 개는 $\delta(t)$입니다. 목줄의 길이 $|\delta(t) - \gamma(t)|$가 늘 사람과 나무 사이의 거리 $|\gamma(t) - a|$보다 짧으면, 개는 나무에 닿을 수 없고 사람이 나무를 도는 만큼 개도 돕니다((2)).

증명에서 보면, $a$에서 바라본 개의 방향은 사람의 방향에 몫 $h(t) = (\delta(t) - a)/(\gamma(t) - a)$의 방향을 곱한 것입니다. 목줄 조건은 $h(t)$가 $1$을 중심으로 한 반지름 $1$인 원판 안에 머문다는 것이고, 그런 $h$는 $0$ 둘레를 돌지 못해 감는 수가 $0$입니다. 대칭 꼴 (1)의 조건은 $h(t)$가 $0$ 이하인 실수가 되지 않게 하고, 목줄 조건이 성립하면 늘 성립하므로 조금 더 넓은 경우를 다룹니다. 반례 '$\eta_1$과 상수 $2$'는 사람과 개 사이가 벌어지면 결론이 깨질 수 있다는 것을 보여 줍니다.

## 증명

:::idea
몫 $h = (\delta - a)/(\gamma - a)$는 닫힌 연속 경로이고, 가정은 $h$의 값이 $0$과 음의 실수를 피한다는 것입니다. 감는 수의 성질 (6)에 의해 $W(h, 0) = 0$이고, $\delta - a = (\gamma - a)h$이므로 곱 공식으로 $W(\delta, a) = W(\gamma, a) + 0$입니다.
:::

:::hint
$h(t) = \iota(x)$이고 $x \le 0$인 실수 $x$가 있다고 하면 $|h(t) - 1|$과 $|h(t)| + 1$은 각각 무엇입니까?
:::

:::proof
아래에서 "성질 (1)"은 [[properties-of-winding-number|감는 수의 성질]]의 번호, "절댓값 (3)"은 [[modulus-of-complex-number]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호이다.

**(1).** $t \in [0, 1]$이라 하자. $\gamma(t) = a$이면 가정은 $|\delta(t) - a| < 0 + |\delta(t) - a|$가 되어 거짓이므로 $\gamma(t) \ne a$이다. 같은 식으로 $\delta(t) = a$이면 가정은 $|a - \gamma(t)| < |\gamma(t) - a|$가 되는데, [[modulus-of-complex-number]]의 (2)에 의해 두 변이 같으므로 거짓이고, 따라서 $\delta(t) \ne a$이다. 곧 $a$는 두 상에 모두 들지 않는다.

모든 $t$에서
$$
h(t) = \frac{\delta(t) - a}{\gamma(t) - a}
$$
로 $h : [0, 1] \to \mathbb{C}$를 정한다. 연산 (2), (3), (4)의 (i)에 의해 $h$는 연속이고, $\gamma(0) = \gamma(1)$, $\delta(0) = \delta(1)$이므로 $h(0) = h(1)$이며, $\delta(t) \ne a$이므로 체 $\mathbb{C}$에서 $h(t) \ne 0$이다. 따라서 $h$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않는다.

$h(t) \in \Omega$임을 보인다. 체 $\mathbb{C}$에서 $h(t) - 1 = (\delta(t) - \gamma(t))/(\gamma(t) - a)$이므로 절댓값 (3), (4)와 가정에 의해
$$
\begin{aligned}
|h(t) - 1| &= \frac{|\delta(t) - \gamma(t)|}{|\gamma(t) - a|} \\
&< \frac{|\gamma(t) - a| + |\delta(t) - a|}{|\gamma(t) - a|} \\
&= 1 + |h(t)|
\end{aligned}
$$
이다. $h(t) \notin \Omega$라 하자. [[principal-logarithm|주 로그]]의 $\Omega$의 정의에 의해 $h(t) = \iota(x)$이고 $x \le 0$인 실수 $x$가 있다. [[complex-field]]의 연산에 의해 $h(t) - 1 = \iota(x - 1)$이고, [[modulus-of-complex-number]]의 (5)에 의해 $|h(t) - 1| = |x - 1| = 1 - x$이며 $|h(t)| = |x| = -x$이다. 그러면 $|h(t) - 1| = 1 + |h(t)|$이어서 위의 부등식과 어긋난다. 따라서 모든 $t$에서 $h(t) \in \Omega$이다.

성질 (6)을 $h$, 점 $0$, $c = 1$에 쓰면, 모든 $t$에서 $(h(t) - 0)/1 = h(t) \in \Omega$이므로 $W(h, 0) = 0$이다. 성질 (1)에 의해 $\gamma - a$와 $\delta - a$는 시작점과 끝점이 같고 $0$이 상에 들지 않는 연속 경로이며 $W(\gamma - a, 0) = W(\gamma, a)$, $W(\delta - a, 0) = W(\delta, a)$이다. 모든 $t$에서 $\delta(t) - a = (\gamma(t) - a)\,h(t)$이므로 $\delta - a = (\gamma - a)h$이고, 성질 (4)에 의해
$$
\begin{aligned}
W(\delta, a) &= W\bigl((\gamma - a)h, 0\bigr) \\
&= W(\gamma - a, 0) + W(h, 0) \\
&= W(\gamma, a)
\end{aligned}
$$
이다.

**(2).** $t \in [0, 1]$이면 가정과 $0 \le |\delta(t) - a|$([[modulus-of-complex-number]]의 (1))에 의해
$$
\begin{aligned}
|\delta(t) - \gamma(t)| &< |\gamma(t) - a| \\
&\le |\gamma(t) - a| \\
&\quad + |\delta(t) - a|
\end{aligned}
$$
이므로 (1)의 가정이 성립한다. 나머지는 (1)이다.

**(3).** 연산 (3)에 의해 $f + g$는 연속이고 $(f + g)(0) = (f + g)(1)$이다. 모든 $t$에서 $0 \le |g(t)| < |f(t)|$이므로 $f(t) \ne 0$이고, $0$은 $f$의 상에 들지 않는다. $(f + g)(t) - f(t) = g(t)$이므로 $|(f + g)(t) - f(t)| = |g(t)| < |f(t)| = |f(t) - 0|$이다. (2)를 $\gamma = f$, $\delta = f + g$, $a = 0$에 쓰면 $0$은 $f + g$의 상에 들지 않고 $W(f + g, 0) = W(f, 0)$이다.
:::

## 예시와 반례

:::example[$\eta_1$ 둘레를 흔들리며 도는 연속 경로]
$\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 닫힌 연속 경로이고 $e$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 함수입니다. $\delta = \eta_1 + \tfrac{1}{2}\eta_5$, 곧 $\delta(t) = e(t) + \tfrac{1}{2}e(5t)$로 두면 $\delta$는 연속이고 $\delta(0) = \tfrac{3}{2} = \delta(1)$입니다. 모든 $t$에서 $|\tfrac{1}{2}\eta_5(t)| = \tfrac{1}{2} < 1 = |\eta_1(t)|$이므로 (3)에 의해 $W(\delta, 0) = W(\eta_1, 0) = 1$입니다(마지막 등호는 [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)). $\delta(t) - \eta_1(t) = \tfrac{1}{2}\eta_5(t)$는 반지름 $\tfrac{1}{2}$인 원을 다섯 바퀴 돌지만, $\delta$가 $0$ 둘레를 도는 횟수는 $1$입니다.
:::

:::counterexample[$\eta_1$과 상수 $2$]
$\gamma = \eta_1$이고 $\delta$가 $2$의 상수 연속 경로이며 $a = 0$이라 합시다. [[properties-of-winding-number|감는 수의 성질]]의 (5)에 의해 $W(\eta_1, 0) = 1$이고 $W(\delta, 0) = 0$이므로 감는 수가 다릅니다. 가정 (1)은 $t = \tfrac{1}{2}$에서 깨집니다. $\eta_1(\tfrac{1}{2}) = -1$이어서 $|\delta - \gamma| = 3$이고 $|\gamma - 0| + |\delta - 0| = 1 + 2 = 3$이므로 부등식이 등호가 됩니다. 목줄 꼴 (2)의 가정 $|\delta(t) - \gamma(t)| < |\gamma(t)| = 1$은 모든 $t$에서 깨집니다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)에 의해 $|2 - \eta_1(t)| \ge 2 - 1 = 1$이기 때문입니다.
:::

## 확인 질문

:::check[$\gamma = \eta_1$, $\delta = 3\eta_1$, $a = 0$에는 (1)과 (2) 가운데 어느 것을 쓸 수 있는가?]
(1)만 쓸 수 있습니다. 모든 $t$에서 $|\delta(t) - \gamma(t)| = 2$이고 $|\gamma(t)| = 1$이므로 (2)의 가정은 깨지지만, $|\gamma(t)| + |\delta(t)| = 1 + 3 = 4 > 2$이므로 (1)의 가정은 성립합니다. 따라서 $W(3\eta_1, 0) = W(\eta_1, 0) = 1$이고, 이것은 [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)의 $W(0 + 3\eta_1, 0) = 1$과 맞습니다. 두 연속 경로의 자리를 바꾸어 $\gamma = 3\eta_1$, $\delta = \eta_1$로 두면 $|\delta(t) - \gamma(t)| = 2 < 3 = |\gamma(t)|$이므로 (2)도 쓸 수 있습니다.
:::

:::check[$\delta = \eta_2 + \tfrac{1}{2}$의 $0$ 둘레의 감는 수는 무엇인가?]
$2$입니다. $\tfrac{1}{2}$의 상수 연속 경로 $g$와 $f = \eta_2$에서 모든 $t$에서 $|g(t)| = \tfrac{1}{2} < 1 = |f(t)|$이므로 (3)에 의해 $W(\eta_2 + \tfrac{1}{2}, 0) = W(\eta_2, 0) = 2$입니다.
:::
