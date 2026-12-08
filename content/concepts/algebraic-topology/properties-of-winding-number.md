---
title: 감는 수의 성질
title_en: Properties of the Winding Number
aliases: [감는 수의 호모토피 불변성, 감는 수는 국소 상수, 감는 수의 곱 공식, 이은 연속 경로의 감는 수, homotopy invariance of the winding number, winding number is locally constant, winding number of a product]
kind: theorem
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 감는 수는 평행이동과 0 이 아닌 복소수배로 바뀌지 않고, 점 a 를 지나지 않으며 닫힌 채로 움직이는 호모토피로 바꾸어도 바뀌지 않는다. 두 닫힌 연속 경로를 이으면 감는 수가 더해지고, 0 둘레의 감는 수는 곱에서 더해지며 역수와 거꾸로 가는 연속 경로에서 부호가 바뀐다. 원을 n 번 도는 η_n 의 감는 수는 n 이고 상수 연속 경로는 0 이다. 주 로그의 영역 안에 머무는 경로와, 원점에서 상의 모든 점보다 멀리 있는 점에서는 0 이고, 상에 들지 않는 점을 연결 부분집합 안에서 움직여도 바뀌지 않는다. 매개변수를 바꾸어도 같고, 거꾸로 가게 바꾸면 부호가 바뀐다.
requires: [set, function, function-composition, real-number-arithmetic, order-properties-of-reals, interval, mathematical-induction, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-exponential-function, addition-law-of-complex-exponential, continuity-of-complex-operations, complex-plane-as-metric-space, principal-logarithm, topological-space, topology-examples, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, product-topology, maps-into-a-product, max-metric-and-product-topology, open-ball, open-ball-is-open, open-set-in-metric-space, closed-set, metric-space-is-hausdorff, compact-subset-of-hausdorff-is-closed, connected-space, locally-constant-function, circle-from-interval, continuous-path, reparametrization-of-paths, path-homotopy, fundamental-group, covering-map, exponential-covering-of-circle, path-lifting, homotopy-lifting, fundamental-group-of-circle, winding-number]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Definition 4.5.1 (p.109), Lemma 4.5.5 와 Proposition 4.5.6 과 증명 (p.111)"
    checked: original
    note: "출처 Definition 4.5.1 은 열린집합 U 안의 두 닫힌 경로 γ₀, γ₁ : [a, b] → U 가 U 안에서 homotopic 인 것을 연속 H : [a, b] × [0, 1] → U 로서 H(t, 0) = γ₀(t), H(t, 1) = γ₁(t), H(a, s) = H(b, s) 인 것이 있다는 것으로 정의한다. 출처 Proposition 4.5.6 은 그때 U 밖의 모든 점 p 에서 n(γ₀; p) = n(γ₁; p) 라는 것이다. 이 항목의 (2)의 (i)은 U = ℂ − {a} 인 경우이고, 출처의 H(t, s) 를 이 사이트의 약속대로 H(s, t) (s 가 경로의 매개변수)로 쓴다. 출처는 H 의 고른 연속성과 Lemma 4.5.5(가까운 경로의 연속 편각은 가깝다)로 s 에 따른 감는 수가 연속인 정수값 함수라는 것을 보여 Proposition 4.5.6 을 증명한다. 이 항목은 호모토피 들어올림(homotopy-lifting 의 (4))으로 보인다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm and the winding number, 4.1.2 소절 Winding numbers, Definition 4.1.1 뒤 문단 (p.94), Proposition 4.1.3 과 증명 (pp.95–96), Exercise 4.1.6 과 Exercise 4.1.7 (p.96), Exercise 4.1.3 (p.94)"
    checked: original
    note: "출처 Proposition 4.1.3 은 순환 Γ 에 대하여 z 를 n(Γ; z) 로 보내는 함수가 ℂ ∖ Γ 의 연결 성분마다 상수이고 유계가 아닌 성분에서 0 이라는 것이고, 적분의 어림으로 연속성과 0 으로의 수렴을 보인다. 이 항목의 (7)의 (ii)는 앞 절반을 상에 들지 않는 점들의 연결 부분집합에 대한 꼴로, (8)은 뒤 절반의 한 경우(모든 t 에서 |γ(t)| < |a| 인 a)를 진술하고, 증명은 호모토피와 주 로그로 한다. Definition 4.1.1 뒤 문단은 e^{it}, e^{2it}, e^{−it}(t ∈ [0, 2π])의 0 둘레의 감는 수가 1, 2, −1 이라고 적는데, 이것이 (5)의 (ii)의 경우들이다. Exercise 4.1.6 은 원의 경계를 도는 경로의 감는 수가 원 안의 점에서 1, 원 밖의 점에서 0 이라는 것을 보이라는 문제이고 예 '안과 밖에서 본 $\\eta_1$'이 반지름 1, 중심 0 의 경우를 푼다. Exercise 4.1.7 은 p + re^{int} 의 원 안의 점 둘레의 감는 수가 n 이라는 것을 보이라는 문제이고, (5)의 (ii)가 중심 p 에서의 경우이다. Exercise 4.1.3 은 단위원을 품는 열린집합 위의 정칙함수 f 가 음의 실수와 0 을 값으로 갖지 않을 때 ∂𝔻 위의 ∫ f′/f 를 구하라는 문제이고, 값이 Ω 에 드는 닫힌 경로의 감는 수가 0 이라는 (6)의 c = 1 인 경우와 같은 발상이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.2 소절 The real definition of simply connected, Proposition 4.5.10 의 증명 (p.113)"
    checked: original
    note: "출처는 Proposition 4.5.10 의 증명에서 상수 경로 c 의 감는 수 n(c; p) 가 0 인 것은 θ 가 상수이기 때문이라고 적는다. 이 항목의 (5)의 (i)이 그것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수, $\operatorname{Re}$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱 $z^n$은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $0$과 음의 실수를 뺀 평면 $\Omega$는 [[principal-logarithm|주 로그]]의 것이다. $\mathbb{C}$, $\mathbb{R}$, 그 부분집합의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]에서와 같고, $[0, 1] \times [0, 1]$에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 연결 부분집합은 [[connected-space|연결공간]]의 것이다. 연속 경로, 그 상, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류는 [[path-homotopy|경로 호모토피와 경로류]]의 것이다. $u_{\gamma,a}$와 감는 수 $W(\gamma, a)$는 [[winding-number|감는 수]]의 것이고, 닫힌 연속 경로 $\eta_n$은 [[fundamental-group-of-circle|원의 기본군]]의 것이다. 함수 $H : [0, 1] \times [0, 1] \to \mathbb{C}$와 $t \in [0, 1]$에 대하여 $s$에서의 값이 $H(s, t)$인 함수 $[0, 1] \to \mathbb{C}$를 $H_t$로 쓴다([[homotopy-lifting|호모토피 들어올림]]의 $F_t$와 같은 약속이다).

아래에서 $\mathbb{C}$의 연속 경로 $\gamma$, $\delta$에 대하여 $\gamma + b$, $c\gamma$, $\gamma\delta$, $1/\gamma$, $\gamma^n$은 $t$에서의 값이 $\gamma(t) + b$, $c\gamma(t)$, $\gamma(t)\delta(t)$, $1/\gamma(t)$, $\gamma(t)^n$인 함수 $[0, 1] \to \mathbb{C}$이다(뒤의 둘은 $\gamma$의 값이 모두 $0$이 아닐 때). $c\gamma + b$도 같은 뜻이다.

다음이 성립한다.

1. (평행이동과 상수배) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$가 그 상에 들지 않으며, $c \ne 0$과 $b$가 복소수라 하자. 그러면 $c\gamma + b$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고, $ca + b$는 그 상에 들지 않으며
   $$
   W(c\gamma + b, ca + b) = W(\gamma, a)
   $$
   이다. 특히 $W(\gamma - a, 0) = W(\gamma, a)$이다.
2. (호모토피 불변)
   - (i) $H : [0, 1] \times [0, 1] \to \mathbb{C}$가 연속이고, 모든 $t \in [0, 1]$에서 $H(0, t) = H(1, t)$이며, $a$가 $H$의 상 $H([0, 1] \times [0, 1])$에 들지 않는 복소수라 하자. 그러면 모든 $t \in [0, 1]$에서 $H_t$는 $H_t(0) = H_t(1)$인 $\mathbb{C}$의 연속 경로이고 $a$는 그 상에 들지 않으며, $W(H_t, a) = W(H_0, a)$이다. 특히 $W(H_0, a) = W(H_1, a)$이다.
   - (ii) $a$가 복소수이고 $\mathbb{C} - \{a\}$에 부분공간 위상을 준다고 하자. $\gamma$, $\delta$가 $x_0$에서의 $\mathbb{C} - \{a\}$의 닫힌 연속 경로이고 $\mathbb{C} - \{a\}$에서 경로 호모토픽이면 $W(\gamma, a) = W(\delta, a)$이다. 따라서 $x_0$에서의 $\mathbb{C} - \{a\}$의 닫힌 연속 경로 $\gamma$의 감는 수 $W(\gamma, a)$는 경로류 $[\gamma]$에만 따른다.
3. (이은 연속 경로와 거꾸로 가는 연속 경로) $\gamma$, $\delta$가 $\mathbb{C}$의 연속 경로이고 $\gamma(0) = \gamma(1) = \delta(0) = \delta(1)$이며 $a$가 두 상에 모두 들지 않는다고 하자. 그러면 $\gamma \ast \delta$와 $\gamma^-$는 시작점과 끝점이 같고 $a$는 그 상에 들지 않으며
   $$
   \begin{aligned}
   W(\gamma \ast \delta, a) &= W(\gamma, a) \\
   &\quad + W(\delta, a), \\
   W(\gamma^-, a) &= -W(\gamma, a)
   \end{aligned}
   $$
   이다.
4. (곱, 역수, 거듭제곱) $\gamma$, $\delta$가 $\gamma(0) = \gamma(1)$, $\delta(0) = \delta(1)$인 $\mathbb{C}$의 연속 경로이고 $0$이 두 상에 모두 들지 않는다고 하자. 그러면 모든 정수 $n$에 대하여 $\gamma\delta$, $1/\gamma$, $\gamma^n$은 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $0$은 그 상에 들지 않으며
   $$
   \begin{aligned}
   W(\gamma\delta, 0) &= W(\gamma, 0) \\
   &\quad + W(\delta, 0), \\
   W(1/\gamma, 0) &= -W(\gamma, 0), \\
   W(\gamma^n, 0) &= n\, W(\gamma, 0)
   \end{aligned}
   $$
   이다.
5. (기본 예)
   - (i) $b \ne a$인 복소수 $b$의 상수 연속 경로 $\gamma$에 대하여 $W(\gamma, a) = 0$이다.
   - (ii) 모든 정수 $n$, 복소수 $c$, 양의 실수 $r$에 대하여 $W(\eta_n, 0) = n$이고 $W(c + r\eta_n, c) = n$이다. 여기서 $\eta_n$은 값이 모두 $\mathbb{T} \subseteq \mathbb{C}$에 드는 $\mathbb{C}$의 연속 경로로 본다.
6. (주 로그의 영역) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$가 그 상에 들지 않으며, $c \ne 0$인 복소수가 있어 모든 $t \in [0, 1]$에서 $(\gamma(t) - a)/c \in \Omega$이면 $W(\gamma, a) = 0$이다. 특히 모든 $t$에서 $0 < \operatorname{Re}\bigl((\gamma(t) - a)/c\bigr)$이면 $W(\gamma, a) = 0$이다.
7. (상에 들지 않는 점을 움직이기) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $K = \gamma([0, 1])$이라 하자.
   - (i) $a \notin K$이면 $B(a, r) \cap K = \emptyset$인 실수 $r > 0$이 있다. 그런 $r$와 $b \in B(a, r)$에 대하여 $b \notin K$이고 $W(\gamma, b) = W(\gamma, a)$이다.
   - (ii) $A$가 $\mathbb{C}$의 연결 부분집합이고 $A \cap K = \emptyset$이면, $A$의 모든 점 $b$, $b'$에서 $W(\gamma, b) = W(\gamma, b')$이다.
8. (멀리 있는 점) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고, 복소수 $a$가 모든 $t \in [0, 1]$에서 $|\gamma(t)| < |a|$를 만족하면 $a$는 $\gamma$의 상에 들지 않고 $W(\gamma, a) = 0$이다.
9. (매개변수 바꾸기) $\gamma$가 $\gamma(0) = \gamma(1)$인 $\mathbb{C}$의 연속 경로이고 $a$가 그 상에 들지 않으며, $\varphi : [0, 1] \to [0, 1]$가 연속이라 하자. $\varphi(0) = 0$, $\varphi(1) = 1$이거나 $\varphi(0) = 1$, $\varphi(1) = 0$이면 $\gamma \circ \varphi$는 시작점과 끝점이 같은 $\mathbb{C}$의 연속 경로이고 $a$는 그 상에 들지 않는다. 또
   - (i) $\varphi(0) = 0$, $\varphi(1) = 1$이면 $W(\gamma \circ \varphi, a) = W(\gamma, a)$이다.
   - (ii) $\varphi(0) = 1$, $\varphi(1) = 0$이면 $W(\gamma \circ \varphi, a) = -W(\gamma, a)$이다.
:::

:::english
Complex numbers and $\operatorname{Re}$ are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus and powers $z^n$ as in the entries on the modulus and on powers of a complex number. Open balls $B(a, r)$ are as in the entry on the metric of the complex plane, and the plane $\Omega$ with $0$ and the negative reals removed as in the entry on the principal logarithm. The topologies of $\mathbb{C}$, $\mathbb{R}$ and their subsets are as in the entry on gluing the ends of a closed interval into a circle, and $[0, 1] \times [0, 1]$ carries the product topology. Connected subsets are as in the entry on connected spaces. Paths, their images, reversed paths $\gamma^-$ and concatenations $\gamma \ast \delta$ are as in the entry on continuous paths, and path homotopy and path classes as in the entry on path homotopy. $u_{\gamma,a}$ and the winding number $W(\gamma, a)$ are as in the entry on the winding number, and the loops $\eta_n$ as in the entry on the fundamental group of the circle. For a function $H : [0, 1] \times [0, 1] \to \mathbb{C}$ and $t \in [0, 1]$, $H_t$ denotes the function $[0, 1] \to \mathbb{C}$ with value $H(s, t)$ at $s$ (the same convention as $F_t$ in the entry on homotopy lifting).

Below, for paths $\gamma$, $\delta$ in $\mathbb{C}$, $\gamma + b$, $c\gamma$, $\gamma\delta$, $1/\gamma$ and $\gamma^n$ are the functions $[0, 1] \to \mathbb{C}$ with values $\gamma(t) + b$, $c\gamma(t)$, $\gamma(t)\delta(t)$, $1/\gamma(t)$ and $\gamma(t)^n$ at $t$ (the last two when all values of $\gamma$ are nonzero); $c\gamma + b$ is understood in the same way.

Then the following hold.

1. (Translation and scaling) Let $\gamma$ be a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$, let $a$ not lie in its image, and let $c \ne 0$ and $b$ be complex numbers. Then $c\gamma + b$ is a path in $\mathbb{C}$ with equal starting and ending points, $ca + b$ does not lie in its image, and
   $$
   W(c\gamma + b, ca + b) = W(\gamma, a).
   $$
   In particular $W(\gamma - a, 0) = W(\gamma, a)$.
2. (Homotopy invariance)
   - (i) Let $H : [0, 1] \times [0, 1] \to \mathbb{C}$ be continuous with $H(0, t) = H(1, t)$ for all $t \in [0, 1]$, and let $a$ be a complex number not in the image $H([0, 1] \times [0, 1])$. Then for every $t \in [0, 1]$, $H_t$ is a path in $\mathbb{C}$ with $H_t(0) = H_t(1)$, $a$ does not lie in its image, and $W(H_t, a) = W(H_0, a)$. In particular $W(H_0, a) = W(H_1, a)$.
   - (ii) Let $a$ be a complex number and give $\mathbb{C} - \{a\}$ the subspace topology. If $\gamma$, $\delta$ are loops in $\mathbb{C} - \{a\}$ at $x_0$ that are path homotopic in $\mathbb{C} - \{a\}$, then $W(\gamma, a) = W(\delta, a)$. Hence for a loop $\gamma$ in $\mathbb{C} - \{a\}$ at $x_0$, the winding number $W(\gamma, a)$ depends only on the path class $[\gamma]$.
3. (Concatenation and reversal) Let $\gamma$, $\delta$ be paths in $\mathbb{C}$ with $\gamma(0) = \gamma(1) = \delta(0) = \delta(1)$, and let $a$ lie in neither image. Then $\gamma \ast \delta$ and $\gamma^-$ have equal starting and ending points, $a$ does not lie in their images, and
   $$
   \begin{aligned}
   W(\gamma \ast \delta, a) &= W(\gamma, a) \\
   &\quad + W(\delta, a), \\
   W(\gamma^-, a) &= -W(\gamma, a).
   \end{aligned}
   $$
4. (Products, reciprocals, powers) Let $\gamma$, $\delta$ be paths in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ and $\delta(0) = \delta(1)$, and let $0$ lie in neither image. Then for every integer $n$, $\gamma\delta$, $1/\gamma$ and $\gamma^n$ are paths in $\mathbb{C}$ with equal starting and ending points, $0$ does not lie in their images, and
   $$
   \begin{aligned}
   W(\gamma\delta, 0) &= W(\gamma, 0) \\
   &\quad + W(\delta, 0), \\
   W(1/\gamma, 0) &= -W(\gamma, 0), \\
   W(\gamma^n, 0) &= n\, W(\gamma, 0).
   \end{aligned}
   $$
5. (Basic examples)
   - (i) If $\gamma$ is the constant path at a complex number $b \ne a$, then $W(\gamma, a) = 0$.
   - (ii) For every integer $n$, complex number $c$ and positive real $r$, $W(\eta_n, 0) = n$ and $W(c + r\eta_n, c) = n$. Here $\eta_n$ is regarded as a path in $\mathbb{C}$ with all values in $\mathbb{T} \subseteq \mathbb{C}$.
6. (The domain of the principal logarithm) Let $\gamma$ be a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$, let $a$ not lie in its image, and suppose there is a complex number $c \ne 0$ with $(\gamma(t) - a)/c \in \Omega$ for all $t \in [0, 1]$. Then $W(\gamma, a) = 0$. In particular, if $0 < \operatorname{Re}\bigl((\gamma(t) - a)/c\bigr)$ for all $t$, then $W(\gamma, a) = 0$.
7. (Moving a point off the image) Let $\gamma$ be a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$ and let $K = \gamma([0, 1])$.
   - (i) If $a \notin K$, there is a real $r > 0$ with $B(a, r) \cap K = \emptyset$. For such an $r$ and $b \in B(a, r)$, $b \notin K$ and $W(\gamma, b) = W(\gamma, a)$.
   - (ii) If $A$ is a connected subset of $\mathbb{C}$ with $A \cap K = \emptyset$, then $W(\gamma, b) = W(\gamma, b')$ for all points $b$, $b'$ of $A$.
8. (Distant points) Let $\gamma$ be a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$, and let $a$ be a complex number with $|\gamma(t)| < |a|$ for all $t \in [0, 1]$. Then $a$ does not lie in the image of $\gamma$ and $W(\gamma, a) = 0$.
9. (Reparametrization) Let $\gamma$ be a path in $\mathbb{C}$ with $\gamma(0) = \gamma(1)$, let $a$ not lie in its image, and let $\varphi : [0, 1] \to [0, 1]$ be continuous. If $\varphi(0) = 0$ and $\varphi(1) = 1$, or $\varphi(0) = 1$ and $\varphi(1) = 0$, then $\gamma \circ \varphi$ is a path in $\mathbb{C}$ with equal starting and ending points and $a$ does not lie in its image. Moreover,
   - (i) if $\varphi(0) = 0$ and $\varphi(1) = 1$, then $W(\gamma \circ \varphi, a) = W(\gamma, a)$;
   - (ii) if $\varphi(0) = 1$ and $\varphi(1) = 0$, then $W(\gamma \circ \varphi, a) = -W(\gamma, a)$.
:::

## 직관

감는 수는 정수이므로 연속으로 바뀔 수 없습니다. 그래서 점 $a$를 건드리지 않고 연속 경로를 연속으로 움직이면 감는 수는 그대로입니다((2)). 이것이 이 항목의 중심이고, 나머지 대부분은 여기서 나옵니다. 점 $a$를 조금 옮기는 것은 연속 경로를 반대 방향으로 조금 옮기는 것과 같으므로 감는 수는 그대로이고((7)), 원점에서 상의 모든 점보다 멀리 있는 점 $a$에서 보면 경로 전체가 한쪽 반평면 안에 들어 방향이 한 바퀴를 돌 수 없으므로 감는 수는 $0$입니다((8)).

곱 공식 (4)는 복소수의 곱에서 편각이 더해진다는 것을 연속 경로 전체로 옮긴 것입니다. $\gamma(t)\delta(t)$의 방향은 두 방향의 곱이므로, 들어올림으로 재면 두 들어올림의 합이 곱의 들어올림이 됩니다. 이은 연속 경로 (3)은 원의 기본군에서 바퀴 수가 더해지는 것과 같은 계산입니다.

호모토피 불변에서 $a$를 지나지 않는다는 가정이 핵심입니다. 연속 경로가 움직이는 도중에 $a$를 한 번 지나가면 그 순간 방향이 정해지지 않고, 그 앞뒤로 감는 수가 바뀔 수 있습니다(반례 '$0$을 지나는 호모토피').

## 증명

:::idea
감는 수는 $u_{\gamma,a}$의 들어올림의 끝점과 시작점의 차이므로, 대부분의 진술은 새 연속 경로의 $u$를 옛 것으로 쓰고 그 들어올림을 옛 들어올림으로 만드는 것입니다. 호모토피 불변은 원 위의 닫힌 연속 경로를 움직여도 들어올림의 차가 변하지 않는다는 호모토피 들어올림의 진술을 $u$에 쓴 것입니다. (6)은 주 로그를 연속 로그로 써서 시작과 끝의 값이 같다는 것에서, (7)은 $a$에서 $b$로 옮겨 가는 평행이동이 호모토피라는 것에서, (8)은 (6)에서 나옵니다.
:::

:::hint
(4)의 첫 식: $\tilde u$, $\tilde v$가 $u_{\gamma,0}$, $u_{\delta,0}$의 들어올림이면 $e(\tilde u(t) + \tilde v(t))$는 무엇입니까?
:::

:::hint
(7)의 (i): $H(s, t) = \gamma(s) - t(b - a)$로 두고, $H(s, t) - a = \gamma(s) - (a + t(b - a))$에서 $a + t(b - a) \in B(a, r)$임을 보이십시오.
:::

:::proof
아래에서 "감는 수 (1)의 (ii)"는 [[winding-number|감는 수]]의 번호, "원 (1)의 (ii)"는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호, "경로 들어올림 (2)"는 [[path-lifting|경로 들어올림]]의 번호, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "절댓값 (3)"은 [[modulus-of-complex-number]]의 번호, "덧셈 법칙 (1)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 번호, "로그 (3)"은 [[principal-logarithm|주 로그]]의 번호이다. $e$를 통한 들어올림은 감는 수 (1)의 (ii)에 의해 늘 있다.

**준비.** 실수 $x$, $y$에 대하여 $2\pi i (x + y) = 2\pi i x + 2\pi i y$이고 $2\pi i(-x) = -2\pi i x$이므로 덧셈 법칙 (1)과 (2)에 의해
$$
\begin{gathered}
e(x + y) = e(x)\,e(y), \\
e(-x) = e(x)^{-1}
\end{gathered}
$$
이다. 따라서 $\tilde u$, $\tilde v : [0, 1] \to \mathbb{R}$가 연속함수 $u$, $v : [0, 1] \to \mathbb{T}$의 들어올림이고 $\tau$가 실수이면, $t$에서의 값이 $\tilde u(t) + \tilde v(t)$, $-\tilde u(t)$, $\tau + \tilde u(t)$인 함수는 각각 $t$에서의 값이 $u(t)v(t)$, $u(t)^{-1}$, $e(\tau)u(t)$인 함수의 들어올림이다. 이 세 함수가 연속이라는 것은 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에서 나온다(상수함수와 $-1$배를 곱으로 본다).

**(1).** 연산 (2)와 (3)에 의해 $c\gamma + b$는 연속이고 $(c\gamma + b)(0) = c\gamma(0) + b = c\gamma(1) + b = (c\gamma + b)(1)$이다. $t \in [0, 1]$이면
$$
(c\gamma(t) + b) - (ca + b) = c\,(\gamma(t) - a)
$$
이고 $c \ne 0$, $\gamma(t) - a \ne 0$이므로 체 $\mathbb{C}$에서 이 값은 $0$이 아니다. 곧 $ca + b$는 상에 들지 않는다. 절댓값 (3)에 의해 $|c(\gamma(t) - a)| = |c|\,|\gamma(t) - a|$이므로, $w = c/|c|$로 두면
$$
u_{c\gamma + b,\, ca + b}(t) = w\, u_{\gamma,a}(t)
$$
이다. 절댓값 (3), (4), (5)에 의해 $|w| = |c|\,|c|^{-1} = 1$이므로 $w \in \mathbb{T}$이고, 원 (1)의 (iv)에 의해 $e(\tau) = w$인 실수 $\tau$가 있다. $\tilde u$를 $u_{\gamma,a}$의 들어올림이라 하면 준비에 의해 $\tau + \tilde u$는 $u_{c\gamma + b,\, ca + b}$의 들어올림이므로
$$
\begin{aligned}
&W(c\gamma + b, ca + b) \\
&\quad = (\tau + \tilde u(1)) - (\tau + \tilde u(0)) \\
&\quad = W(\gamma, a)
\end{aligned}
$$
이다. $c = 1$, $b = -a$로 두면 $W(\gamma - a, 0) = W(\gamma, a)$이다.

**(2)의 (i).** $U(s, t) = (H(s, t) - a)/|H(s, t) - a|$로 $U : [0, 1] \times [0, 1] \to \mathbb{C}$를 정한다. $H$의 값은 $a$가 아니므로 절댓값 (1)에 의해 $|H(s, t) - a| > 0$이다. 연산 (2), (3)에 의해 $H - a$와 $|H - a|$, 그리고 $\iota$와의 합성인 $\iota \circ |H - a|$가 연속이고([[composition-of-continuous-maps|연속사상의 합성]]의 (1)), 그 값이 $0$이 아니므로 연산 (4)의 (i)에 의해 $U$는 연속이다. 절댓값 (3), (4), (5)에 의해 $|U(s, t)| = 1$이므로 $U$의 값은 $\mathbb{T}$에 들고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $\mathbb{T}$로 둔 $U$도 연속이다. 모든 $t$에서 $H(0, t) = H(1, t)$이므로 $U(0, t) = U(1, t)$이다. 원 (1)의 (iv)에 의해 $e(y_0) = U(0, 0)$인 실수 $y_0$이 있으므로 [[homotopy-lifting|호모토피 들어올림]]의 (1)에 의해 $e$를 통한 $U$의 들어올림이 있고, 같은 항목의 (4)의 (i), (ii)에 의해 정수 $k$가 있어 모든 $t \in [0, 1]$과 $e$를 통한 $U_t$의 모든 들어올림 $\lambda$에서 $\lambda(1) - \lambda(0) = k$이다.

$t \in [0, 1]$이라 하자. [[maps-into-a-product|곱공간으로 가는 사상]]의 (4)의 (iv)에 의해 $H_t$는 연속이고, $H_t(0) = H(0, t) = H(1, t) = H_t(1)$이며, $H_t$의 값은 $H$의 값이므로 $a$는 $H_t$의 상에 들지 않는다. 모든 $s$에서 $u_{H_t, a}(s) = U(s, t) = U_t(s)$이므로 $u_{H_t, a} = U_t$이고, 따라서 $W(H_t, a) = k$이다. $t$에 따르지 않으므로 $W(H_t, a) = W(H_0, a)$이다.

**(2)의 (ii).** $F$를 $\mathbb{C} - \{a\}$에서 $\gamma$에서 $\delta$로의 경로 호모토피라 하자. [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $\mathbb{C}$로 둔 $F$도 연속이고, 그 값은 $a$가 아니다. 경로 호모토피의 정의에 의해 모든 $t$에서 $F(0, t) = x_0 = F(1, t)$이고 $F_0 = \gamma$, $F_1 = \delta$이다. [[continuous-path]]의 (5)에 의해 $\gamma$, $\delta$는 $\mathbb{C}$의 연속 경로이기도 하므로, (i)에 의해 $W(\gamma, a) = W(F_0, a) = W(F_1, a) = W(\delta, a)$이다. [[fundamental-group]]의 (1)에 의해 $[\gamma] = [\delta]$인 것은 정확히 $\gamma$와 $\delta$가 경로 호모토픽일 때이므로, $W(\gamma, a)$는 $[\gamma]$에만 따른다.

**(3).** [[continuous-path]]의 (3)과 (2)에 의해 $\gamma \ast \delta$는 $\gamma(0)$에서 $\delta(1)$로 가는 연속 경로이고 그 상은 두 상의 합집합이며, $\gamma^-$는 $\gamma(1)$에서 $\gamma(0)$으로 가는 연속 경로이고 그 상은 $\gamma$의 상이다. 따라서 둘 다 시작점과 끝점이 같고 $a$는 그 상에 들지 않는다. $u = u_{\gamma,a}$, $v = u_{\delta,a}$로 두면 $u(1) = v(0)$이고, $0 \le t \le \tfrac{1}{2}$에서 $u_{\gamma \ast \delta, a}(t) = u(2t)$, $\tfrac{1}{2} \le t \le 1$에서 $u_{\gamma \ast \delta, a}(t) = v(2t - 1)$이므로 [[continuous-path]]의 (3)의 유일성에 의해 $u_{\gamma \ast \delta, a} = u \ast v$이다. 같은 식으로 $u_{\gamma^-, a}(t) = u(1 - t)$이므로 $u_{\gamma^-, a} = u^-$이다.

$\tilde u$를 $u$의 들어올림이라 하자. 경로 들어올림 (2)에 의해 $\tilde u(1)$에서 시작하는 $v$의 들어올림 $\tilde v$가 있고, $\tilde u \ast \tilde v$는 $u \ast v$의 들어올림이며 그 끝점은 $\tilde v(1)$이다. 따라서
$$
\begin{aligned}
W(\gamma \ast \delta, a) &= \tilde v(1) - \tilde u(0) \\
&= (\tilde v(1) - \tilde v(0)) \\
&\quad + (\tilde u(1) - \tilde u(0)) \\
&= W(\delta, a) + W(\gamma, a)
\end{aligned}
$$
이다. 경로 들어올림 (3)에 의해 $\tilde u^-$는 $\tilde u(1)$에서 시작하는 $u^-$의 들어올림이고 그 끝점은 $\tilde u(0)$이므로 $W(\gamma^-, a) = \tilde u(0) - \tilde u(1) = -W(\gamma, a)$이다.

**(4).** 연산 (3)에 의해 $\gamma\delta$는 연속이고, $\gamma(t) \ne 0$, $\delta(t) \ne 0$이므로 체 $\mathbb{C}$에서 $\gamma(t)\delta(t) \ne 0$이다. 연산 (4)의 (i)에 의해 $1/\gamma$는 연속이고 그 값은 $0$이 아니다. 시작점과 끝점이 같다는 것은 $\gamma(0) = \gamma(1)$, $\delta(0) = \delta(1)$에서 바로 나온다. 절댓값 (3)과 (4)에 의해 $|\gamma(t)\delta(t)| = |\gamma(t)|\,|\delta(t)|$이고 $|1/\gamma(t)| = 1/|\gamma(t)|$이므로
$$
\begin{aligned}
u_{\gamma\delta, 0}(t) &= u_{\gamma,0}(t)\, u_{\delta,0}(t), \\
u_{1/\gamma, 0}(t) &= u_{\gamma,0}(t)^{-1}
\end{aligned}
$$
이다. $\tilde u$, $\tilde v$를 $u_{\gamma,0}$, $u_{\delta,0}$의 들어올림이라 하면 준비에 의해 $\tilde u + \tilde v$와 $-\tilde u$는 각각 $u_{\gamma\delta,0}$과 $u_{1/\gamma,0}$의 들어올림이므로 $W(\gamma\delta, 0) = W(\gamma, 0) + W(\delta, 0)$이고 $W(1/\gamma, 0) = -W(\gamma, 0)$이다.

거듭제곱: $n \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로, $\gamma^n$이 시작점과 끝점이 같고 값이 $0$이 아닌 연속 경로이며 $W(\gamma^n, 0) = nW(\gamma, 0)$임을 보인다. $n = 0$이면 거듭제곱의 정의($z^0 = 1$)에 의해 $\gamma^0$은 $1$의 상수 연속 경로이므로 (5)의 (i)에 의해 $W(\gamma^0, 0) = 0$이다. $n$에서 성립하면 [[power-of-a-complex-number]]의 (1)에 의해 $\gamma^{n+1} = \gamma^n \gamma$이므로, 앞 문단에 의해 $\gamma^{n+1}$은 그런 연속 경로이고 $W(\gamma^{n+1}, 0) = nW(\gamma, 0) + W(\gamma, 0) = (n + 1)W(\gamma, 0)$이다. $n = -m$이 음의 정수이면 [[power-of-a-complex-number]]의 (2)와 (3)의 (ii)에 의해 모든 $t$에서 $\gamma(t)^n = (\gamma(t)^{-1})^m$이고 $\gamma(t)^{-1} = 1/\gamma(t)$이므로 $\gamma^n = (1/\gamma)^m$이고, $1/\gamma$에 앞의 결과를 쓰면 $W(\gamma^n, 0) = mW(1/\gamma, 0) = -mW(\gamma, 0) = nW(\gamma, 0)$이다.

**(5)의 (i).** [[continuous-path]]의 (1)에 의해 $\gamma$는 $b$에서 $b$로 가는 연속 경로이고 그 상은 $\{b\}$이므로 $a$는 상에 들지 않는다. $u_{\gamma,a}$는 값이 모두 $w = (b - a)/|b - a| \in \mathbb{T}$인 상수함수이다. 원 (1)의 (iv)에 의해 $e(\tau) = w$인 실수 $\tau$가 있고, 값이 모두 $\tau$인 상수함수는 연속이며 $u_{\gamma,a}$의 들어올림이므로 $W(\gamma, a) = \tau - \tau = 0$이다.

**(5)의 (ii).** [[fundamental-group-of-circle|원의 기본군]]의 (1)에 의해 $\eta_n$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\phi_0([\eta_n]) = n$이다. [[continuous-path]]의 (5)에 의해 $\eta_n$은 $\mathbb{C}$의 연속 경로이기도 하고, 감는 수 (4)에 의해 $W(\eta_n, 0) = \phi_0([\eta_n]) = n$이다. $\iota(r) \ne 0$이므로 (1)을 $\gamma = \eta_n$, $a = 0$과 상수 $\iota(r)$, $c$에 쓰면 $W(c + r\eta_n, c) = W(\eta_n, 0) = n$이다.

**(6).** $\delta = c^{-1}\gamma + (-c^{-1}a)$로 두면 모든 $t$에서 $\delta(t) = (\gamma(t) - a)/c$이고, (1)을 상수 $c^{-1}$, $-c^{-1}a$에 쓰면 $c^{-1}a + (-c^{-1}a) = 0$이므로 $W(\delta, 0) = W(\gamma, a)$이다. $\delta$의 값은 모두 $\Omega$에 드므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 공역을 $\Omega$로 둔 $\delta$는 연속이고, 로그 (2)에 의해 $\operatorname{Log} : \Omega \to \mathbb{C}$가 연속이므로 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $L = \operatorname{Log} \circ \delta : [0, 1] \to \mathbb{C}$는 연속이다. 로그 (3)에 의해 모든 $t$에서 $\exp(L(t)) = \delta(t) = \delta(t) - 0$이므로 감는 수 (3)에 의해 $L(1) - L(0) = 2\pi i\, W(\delta, 0)$이다. $\delta(1) = \delta(0)$이므로 $L(1) = L(0)$이고, $2\pi i \ne 0$이므로 $W(\gamma, a) = W(\delta, 0) = 0$이다. 모든 $t$에서 $0 < \operatorname{Re}\bigl((\gamma(t) - a)/c\bigr)$이면 로그 (1)의 (i)에 의해 $(\gamma(t) - a)/c \in \Omega$이므로 앞의 경우이다.

**(7)의 (i).** [[continuous-path]]의 (6)에 의해 $K$는 $\mathbb{C}$의 콤팩트 부분집합이다. [[complex-plane-as-metric-space|복소평면의 거리]]의 (1)에 의해 $(\mathbb{C}, d)$는 거리공간이고 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)에 의해 $\mathbb{C}$는 하우스도르프 공간이므로, [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)에 의해 $K$는 닫힌집합이고, [[closed-set]]의 (6)에 의해 $(\mathbb{C}, d)$에서 닫힌집합이다. $a \in \mathbb{C} - K$이므로 [[open-set-in-metric-space]]의 (3)에 의해 $B(a, r) \cap K = \emptyset$인 실수 $r > 0$이 있다.

그런 $r$와 $b \in B(a, r)$를 잡는다. $B(a, r) \cap K = \emptyset$이므로 $b \notin K$이다. $H(s, t) = \gamma(s) - \iota(t)(b - a)$로 $H : [0, 1] \times [0, 1] \to \mathbb{C}$를 정한다. [[maps-into-a-product|곱공간으로 가는 사상]]의 (1)의 (i)에 의해 두 사영이 연속이므로, [[composition-of-continuous-maps|연속사상의 합성]]의 (1)과 연산 (2), (3)에 의해 $H$는 연속이다. 모든 $t$에서 $H(0, t) = H(1, t)$이다. $s$, $t \in [0, 1]$이고 $p = a + \iota(t)(b - a)$이면, 절댓값 (3), (5)와 $t \ge 0$에 의해
$$
|p - a| = t\,|b - a| \le |b - a| < r
$$
이므로 [[complex-plane-as-metric-space|복소평면의 거리]]의 (3)에 의해 $p \in B(a, r)$이고 $p \notin K$이다. 따라서 $H(s, t) - a = \gamma(s) - p \ne 0$이고, $a$는 $H$의 상에 들지 않는다. (2)의 (i)에 의해 $W(H_0, a) = W(H_1, a)$이다. 그런데 $H_0 = \gamma$이고 모든 $s$에서 $H_1(s) - a = \gamma(s) - b$이므로 $u_{H_1, a} = u_{\gamma, b}$이고 $W(H_1, a) = W(\gamma, b)$이다. 따라서 $W(\gamma, b) = W(\gamma, a)$이다.

**(7)의 (ii).** $A$에 $\mathbb{C}$의 부분공간 위상을 주고 $f : A \to \mathbb{R}$를 $f(b) = W(\gamma, b)$로 정한다. $b \in A$이면 $b \notin K$이므로 (i)에 의해 $B(b, r) \cap K = \emptyset$인 $r > 0$이 있다. [[open-ball-is-open|열린 공은 열린집합]]의 (1)과 [[topology-examples]]의 (4)에 의해 $B(b, r)$는 $\mathbb{C}$의 열린집합이므로 [[subspace-topology]]의 정의에 의해 $V = B(b, r) \cap A$는 $A$의 열린집합이고 $b \in V$이다. (i)에 의해 모든 $b' \in V$에서 $f(b') = W(\gamma, b') = W(\gamma, b) = f(b)$이므로 $f|_V$는 상수이다. 따라서 $f$는 국소 상수이고, $A$가 연결공간이므로 [[locally-constant-function|국소 상수 함수]]의 (3)에 의해 $f$는 상수이다.

**(8).** $|a| > |\gamma(0)| \ge 0$이므로 $a \ne 0$이다. $t \in [0, 1]$에서 $\gamma(t) = a$이면 $|\gamma(t)| = |a|$이어서 가정과 어긋나므로 $a$는 상에 들지 않는다. $c = -a$로 두면 $c \ne 0$이고
$$
\begin{aligned}
\left| \frac{\gamma(t) - a}{-a} - 1 \right| &= \left| \frac{\gamma(t)}{-a} \right| \\
&= \frac{|\gamma(t)|}{|a|} < 1
\end{aligned}
$$
이다(절댓값 (2)와 (4)). 따라서 $(\gamma(t) - a)/c \in B(1, 1)$이고, 로그 (7)에 의해 $B(1, 1) \subseteq \Omega$이므로 (6)에 의해 $W(\gamma, a) = 0$이다.

**(9).** [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (1)에 의해 $\gamma \circ \varphi$는 $\gamma(\varphi(0))$에서 $\gamma(\varphi(1))$로 가는 연속 경로이다. 두 경우 모두 $\{\varphi(0), \varphi(1)\} = \{0, 1\}$이고 $\gamma(0) = \gamma(1)$이므로 $\gamma(\varphi(0)) = \gamma(\varphi(1))$이다. $\gamma \circ \varphi$의 값은 $\gamma$의 값이므로 $a$는 그 상에 들지 않고, 모든 $t$에서 $u_{\gamma \circ \varphi, a}(t) = u_{\gamma,a}(\varphi(t))$이다. $\tilde u$를 $u_{\gamma,a}$의 들어올림이라 하면 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $\tilde u \circ \varphi$는 연속이고, 모든 $t$에서 $e(\tilde u(\varphi(t))) = u_{\gamma,a}(\varphi(t))$이므로 $\tilde u \circ \varphi$는 $u_{\gamma \circ \varphi, a}$의 들어올림이다. 따라서
$$
W(\gamma \circ \varphi, a) = \tilde u(\varphi(1)) - \tilde u(\varphi(0))
$$
이고, 이것은 (i)의 경우 $\tilde u(1) - \tilde u(0) = W(\gamma, a)$, (ii)의 경우 $\tilde u(0) - \tilde u(1) = -W(\gamma, a)$이다.
:::

## 예시와 반례

:::example[안과 밖에서 본 $\eta_1$]
$K = \eta_1([0, 1])$의 점은 모두 절댓값이 $1$입니다. $|b| < 1$이면 $B(0, 1) \cap K = \emptyset$이고 $b \in B(0, 1)$이므로, (7)의 (i)을 $a = 0$, $r = 1$에 쓰고 (5)의 (ii)를 쓰면
$$
W(\eta_1, b) = W(\eta_1, 0) = 1
$$
입니다. $|b| > 1$이면 모든 $t$에서 $|\eta_1(t)| = 1 < |b|$이므로 (8)에 의해 $W(\eta_1, b) = 0$입니다. 원 위의 점 $|b| = 1$에서는 감는 수를 정하지 않습니다.
:::

:::example[$\eta_1$과 $\eta_2$의 곱]
모든 $t$에서 $\eta_1(t)\eta_2(t) = e(t)e(2t) = e(3t) = \eta_3(t)$입니다(증명의 준비에 있는 $e(x + y) = e(x)e(y)$). (4)로 계산하면 $W(\eta_1\eta_2, 0) = W(\eta_1, 0) + W(\eta_2, 0) = 1 + 2 = 3$이고, (5)의 (ii)의 $W(\eta_3, 0) = 3$과 맞습니다. 같은 식으로 $1/\eta_1 = \eta_{-1}$이고 $W(1/\eta_1, 0) = -1$입니다.
:::

:::counterexample[$0$을 지나는 호모토피]
$H(s, t) = \eta_1(s) - 2t$로 정한 $H$는 연속이고 $H(0, t) = H(1, t)$입니다. $H_0 = \eta_1$이므로 $W(H_0, 0) = 1$입니다. $H_1 = \eta_1 - 2$이고, (1)을 $c = 1$, $b = -2$에 쓰면 $W(\eta_1 - 2, 0) = W(\eta_1, 2)$이며, 모든 $s$에서 $|\eta_1(s)| = 1 < 2$이므로 (8)에 의해 이것은 $0$입니다. 두 감는 수가 다른 것은 $H$의 상이 $0$을 품기 때문입니다. 실제로 $H(0, \tfrac{1}{2}) = 1 - 1 = 0$입니다. (2)의 (i)에서 $a$가 $H$의 상에 들지 않는다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$a$가 $\gamma$의 상에 들지 않을 때 $1/(\gamma - a)$의 $0$ 둘레의 감는 수는 무엇인가?]
$-W(\gamma, a)$입니다. (1)에 의해 $\gamma - a$는 $0$을 지나지 않는 연속 경로이고 $W(\gamma - a, 0) = W(\gamma, a)$이며, (4)에 의해 $W(1/(\gamma - a), 0) = -W(\gamma - a, 0) = -W(\gamma, a)$입니다.
:::

:::check[(7)의 (ii)에서 $A$가 연결 부분집합이라는 가정을 빼면 무엇이 잘못되는가?]
감는 수가 다를 수 있습니다. $\gamma = \eta_1$이고 $A = \{0, 2\}$이면 $A$는 $\eta_1$의 상과 만나지 않지만, 예시 '안과 밖에서 본 $\eta_1$'에 의해 $W(\eta_1, 0) = 1$이고 $W(\eta_1, 2) = 0$입니다. 서로 다른 두 점으로 된 $\mathbb{C}$의 부분집합은 연결이 아니므로 가정에 맞지 않습니다.
:::
