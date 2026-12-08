---
title: 원 위의 연속 제곱근은 없다
title_en: No Continuous Square Root on the Circle
aliases: [연속 제곱근, 연속 n제곱근, 연속 로그, 제곱근의 가지, continuous square root, continuous nth root, continuous logarithm, branch of the square root]
kind: theorem
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 원 𝕋 위의 연속함수 s 로서 모든 z 에서 s(z)² = z 인 것은 없다. 더 일반적으로 n ≥ 2 이면 연속 n제곱근도, exp(L(z)) = z 인 연속함수 L 도 없고, 𝕋 를 품는 ℂ − {0} 같은 집합 위에서도 마찬가지이다. s∘e₀ 를 들어올리면 n 배가 t 와 정수만큼 차이 나야 하는데, 그러면 끝점의 차가 1/n 이 되어 정수가 아니다.
requires: [set, function, function-composition, prime-number, real-number-arithmetic, order-properties-of-reals, interval, power-of-a-real-number, topological-space, continuous-map, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, max-metric-and-product-topology, connected-subsets-of-reals, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, continuity-of-complex-operations, complex-exponential-function, addition-law-of-complex-exponential, continuity-of-complex-exponential, principal-logarithm, unit-circle-parametrization, circle-from-interval, continuous-path, covering-map, exponential-covering-of-circle, path-lifting]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Basic properties of holomorphic functions, Exercise 2.2.20 (b) (p.37); 5.4절 Counting zeros and poles, Exercise 5.4.7 (p.139)"
    checked: original
    note: "출처 연습문제 2.2.20 (b)는 f(z)² = z 인 연속함수 f : ℂ ∖ {0} → ℂ 가 없음을 보이라고 하고, '단위원만 보면 된다'는 힌트를 준다. 이 항목의 (1)과 (4)를 합친 것(S = ℂ − {0})이 그 진술이고, (4)의 증명이 그 힌트처럼 𝕋 위의 (1)로 줄인다. 같은 출처 연습문제 5.4.7 은 영역 U 에서 g² = z − p 인 정칙함수 g 가 있으면 n(γ; p) = 1 인 닫힌 경로 γ 가 U 안에 없음을 보이라고 한다. p 둘레를 한 번 도는 닫힌 경로가 있는 곳에는 z − p 의 제곱근이 없다는 같은 쪽의 진술이고, 이 항목은 정칙성 없이 연속성만 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm and the winding number, 4.1.1 The logarithm (p.93), Exercise 4.1.1 (p.94)"
    checked: original
    note: "출처는 로그의 가지(branch)를 정칙이고 L′(z) = 1/z 이며 값이 log z 의 한 값인 함수로 정의하고, '모든 U 에서 로그의 가지를 정할 수 있는 것은 아니다'라고 적으며, 0 을 품지 않는 별 모양 U 에서는 정할 수 있다고 한다. 이 항목의 (3)은 정칙성 없이 연속성만으로 𝕋 위에 exp(L(z)) = z 인 L 이 없다는 것이고, 예시 '음의 실수축을 빼면 제곱근이 있다'는 별 모양 영역 Ω 위의 가지 Log 로 제곱근을 만든다. 출처는 같은 쪽에서 1 에서 원을 따라 log 의 가지를 이어 가면 1 로 돌아왔을 때 가지가 2πi 만큼 어긋난다고 적는데, (3)의 증명과 같은 발상이다. 출처 Exercise 4.1.1 은 원점에서 a 를 지나는 반직선 R_a 를 뺀 ℂ ∖ R_a 에 로그의 가지가 있음을 보이라는 문제이고, 예시 '음의 실수축을 빼면 제곱근이 있다'의 Ω 는 a = −1 인 ℂ ∖ R_{−1} 과 같은 집합이다."
  - ref: beck-first-course-complex-analysis
    loc: "Logarithms and Complex Exponentials 절, 로그의 가지의 정의와 주 로그가 가지라는 문단, source/sec_logexp.ptx:30–41, 119–133"
    checked: original
    note: "출처는 영역 G 위의 연속함수 f : G → ℂ 로서 exp(f(z)) = z 인 것을 로그의 가지(a branch of the logarithm)라 정의한다(30–41). 이 항목의 (3)과 (4)는 그 조건을 𝕋 나 ℂ − {0} 처럼 𝕋 를 품는 집합 위에서 만족하는 연속함수가 없다는 것이다. 출처는 주 로그가 음의 실수 쪽에서 연속이 아니고 ℂ ∖ ℝ_{≤0} 위의 가지라고 적는데(120–123), 예시 '음의 실수축을 빼면 제곱근이 있다'는 그 영역 위의 Log 로 제곱근을 만든다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "2절 Covering spaces, Lifting Theorem 의 증명 뒤 문단 (cc.tex:954–956, p. 8)"
    checked: original
    note: "출처는 원 S¹ ⊂ ℂ − {0} 으로 가는 사상 f 가 n제곱근을 갖는 것은 정확히 유도된 준동형 f_* : π₁(B) → ℤ 가 n 으로 나누어떨어질 때라고 증명 없이 한 문장으로 적는다. 이 항목의 (2)는 그 가운데 f 가 𝕋 의 항등함수인 경우의 '갖지 않는다' 쪽이고(f_* 가 1 을 1 로 보내므로 n ≥ 2 로 나누어떨어지지 않는다), 이 항목은 기본군 대신 들어올림과 정수값 연속함수의 상수성으로 증명한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱 $z^n$은 [[power-of-a-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]]의 것이다. 원 $\mathbb{T}$, 함수 $e$와 $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다.

$S \subseteq \mathbb{C}$이고 $n$이 양의 정수일 때, 함수 $s : S \to \mathbb{C}$로서 모든 $z \in S$에서 $s(z)^n = z$인 것을 $S$ 위의 **$n$제곱근을 고른 함수**라 하고, $n = 2$일 때 **제곱근을 고른 함수**라 한다. 이 이름은 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다. 다음이 성립한다.

1. (제곱근) $\mathbb{T}$ 위의 연속인 제곱근을 고른 함수는 없다. 곧 연속함수 $s : \mathbb{T} \to \mathbb{C}$로서 모든 $z \in \mathbb{T}$에서 $s(z)^2 = z$인 것은 없다.
2. ($n$제곱근) $n$이 $2$ 이상인 정수이면 $\mathbb{T}$ 위의 연속인 $n$제곱근을 고른 함수는 없다.
3. (로그) 연속함수 $L : \mathbb{T} \to \mathbb{C}$로서 모든 $z \in \mathbb{T}$에서 $\exp(L(z)) = z$인 것은 없다.
4. ($\mathbb{T}$를 품는 집합) $\mathbb{T} \subseteq S \subseteq \mathbb{C}$이면 (1), (2), (3)은 $\mathbb{T}$를 $S$로 바꾸어도 성립한다. 특히 $\mathbb{C} - \{0\}$ 위에는 연속인 제곱근을 고른 함수도, 모든 $z$에서 $\exp(L(z)) = z$인 연속함수 $L$도 없다.
:::

:::english
Complex numbers are as in the entry on complex numbers; the field operations of $\mathbb{C}$, the function $\iota$ and the convention of writing real numbers in place of complex numbers as in the entry on the complex field; the modulus as in the entry on the modulus; powers $z^n$ as in the entry on powers of a complex number; the complex exponential $\exp$ as in the entry on the complex exponential function. The circle $\mathbb{T}$ and the functions $e$ and $e_0$ are as in the entry on the circle obtained by gluing the ends of a closed interval. $\mathbb{C}$ carries the metric topology of the entry on the metric of the complex plane, and subsets of $\mathbb{C}$ carry the subspace topology.

For $S \subseteq \mathbb{C}$ and a positive integer $n$, a function $s : S \to \mathbb{C}$ with $s(z)^n = z$ for all $z \in S$ is called a **function choosing $n$th roots** on $S$, and for $n = 2$ a **function choosing square roots**. These names are used in this sense in this entry and wherever it is cited. Then the following hold.

1. (Square roots) There is no continuous function choosing square roots on $\mathbb{T}$. That is, there is no continuous function $s : \mathbb{T} \to \mathbb{C}$ with $s(z)^2 = z$ for all $z \in \mathbb{T}$.
2. ($n$th roots) If $n$ is an integer with $n \ge 2$, there is no continuous function choosing $n$th roots on $\mathbb{T}$.
3. (Logarithms) There is no continuous function $L : \mathbb{T} \to \mathbb{C}$ with $\exp(L(z)) = z$ for all $z \in \mathbb{T}$.
4. (Sets containing $\mathbb{T}$) If $\mathbb{T} \subseteq S \subseteq \mathbb{C}$, then (1), (2) and (3) remain true with $\mathbb{T}$ replaced by $S$. In particular, on $\mathbb{C} - \{0\}$ there is neither a continuous function choosing square roots nor a continuous function $L$ with $\exp(L(z)) = z$ for all $z$.
:::

## 직관

원 위의 점 $z = e(t)$의 제곱근으로 $e(t/2)$를 고르는 것이 자연스럽습니다. $t$를 $0$에서 $1$까지 움직이면 $z$는 원을 한 바퀴 돌아 $1$로 돌아오지만, $e(t/2)$는 반 바퀴만 돌아 $1$이 아닌 $-1$에 닿습니다. 출발점의 제곱근 $1$과 도착점의 제곱근 $-1$이 어긋나므로, 원 위에서 제곱근을 끊기지 않게 고르려고 하면 한 바퀴를 돈 자리에서 반드시 끊깁니다.

증명은 이 "반 바퀴"를 들어올림으로 셉니다. 연속인 $n$제곱근 $s$가 있다면 $s(e_0(t))$를 실수직선으로 들어올린 $\tilde v$에 대해 $n\tilde v$는 $e_0$의 들어올림이므로, $[0, 1]$이 연결이라는 것 때문에 $t$와 정수만큼만 다릅니다. 그러면 $\tilde v$는 끝에서 처음보다 $1/n$만큼 커지는데, $s$는 출발점과 도착점(둘 다 $1$)에서 같은 값을 가지므로 그 차는 정수여야 합니다. $n \ge 2$이면 $1/n$은 정수가 아닙니다. 로그가 있으면 $\exp(L/2)$가 제곱근이 되므로 (3)은 (1)에서 나옵니다.

## 증명

:::idea
$s \circ e_0$의 들어올림 $\tilde v$를 잡으면 $n\tilde v$와 $t$는 둘 다 $e_0$의 들어올림이어서 정수만큼 차이 납니다. 그러면 $\tilde v(1) - \tilde v(0) = 1/n$이지만, $e(\tilde v(1)) = e(\tilde v(0))$이므로 그 차는 정수입니다.
:::

:::hint
$e(nx) = e(x)^n$입니다. 이것으로 $n\tilde v$가 무엇의 들어올림인지 보십시오.
:::

:::hint
$t \in [0, 1]$에서의 값이 $t$인 포함함수 $[0, 1] \to \mathbb{R}$도 $e_0$의 들어올림입니다. 같은 연속함수의 두 들어올림은 연결공간 위에서 어떤 관계에 있습니까?
:::

:::proof
아래에서 "부분공간 연속 (3)"처럼 쓴 것은 [[subspace-and-continuity]]의 번호이고, "연산 (3)"은 [[continuity-of-complex-operations|복소수 연산의 연속]]의, "지수 법칙 (3)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의, "덮개 (3)"은 [[exponential-covering-of-circle|원의 지수 피복]]의 번호이다. 들어올림은 [[covering-map|피복 사상]]의 뜻이고, 덮개 (1)의 (iii)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상이다. 실수의 계산은 [[real-number-arithmetic]], 부등식은 [[order-properties-of-reals]]로 한다.

**(2).** $n \ge 2$이고 $s : \mathbb{T} \to \mathbb{C}$가 연속이며 모든 $z \in \mathbb{T}$에서 $s(z)^n = z$라 하자.

*$s$의 값은 $\mathbb{T}$에 든다.* $z \in \mathbb{T}$이면 [[power-of-a-complex-number]]의 (4)에 의해 $|s(z)|^n = |s(z)^n| = |z| = 1$이다. $0 \le |s(z)|$이고 [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (iv)에 의해 $1^n = 1$이므로, 그 항목의 (6)의 (iii)에 의해 $|s(z)| = 1$, 곧 $s(z) \in \mathbb{T}$이다. 부분공간 연속 (3)의 (i)에 의해 공역을 $\mathbb{T}$로 둔 $s : \mathbb{T} \to \mathbb{T}$는 연속이다.

*들어올림.* [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (i)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 연속이고, $e_0(0) = e_0(1) = 1$이다(같은 항목의 (1)의 (ii)). [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $v = s \circ e_0 : [0, 1] \to \mathbb{T}$는 연속이므로 $\mathbb{T}$의 연속 경로이다. 같은 항목의 (1)의 (iv)에 의해 $e$는 전사이므로 $e(y_0) = v(0)$인 실수 $y_0$이 있고, [[path-lifting|연속 경로의 들어올림]]의 (1)에 의해 $y_0$에서 시작하는 $v$의 들어올림 $\tilde v : [0, 1] \to \mathbb{R}$가 있다. 곧 $\tilde v$는 연속이고 모든 $t \in [0, 1]$에서 $e(\tilde v(t)) = v(t)$이다.

*$n\tilde v$와 포함함수.* $t \in [0, 1]$에서의 값이 $n\tilde v(t)$인 함수 $w : [0, 1] \to \mathbb{R}$는, 모든 값이 $n$인 상수함수와 $\tilde v$의 곱이므로 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이다. 실수 $x$에 대하여 지수 법칙 (3)에 의해
$$
\begin{aligned}
e(nx) &= \exp\bigl(n \cdot 2\pi i x\bigr) \\
&= \exp(2\pi i x)^n = e(x)^n
\end{aligned}
$$
이므로, 모든 $t \in [0, 1]$에서
$$
\begin{aligned}
e(w(t)) &= e(\tilde v(t))^n \\
&= s(e_0(t))^n = e_0(t)
\end{aligned}
$$
이다. 따라서 $w$는 $e_0$의 들어올림이다. 한편 $[0, 1]$에서 $\mathbb{R}$로 가는 포함함수 $j$는 부분공간 연속 (1)의 (i)에 의해 연속이고 모든 $t$에서 $e(j(t)) = e(t) = e_0(t)$이므로 $j$도 $e_0$의 들어올림이다. [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $[0, 1]$은 연결공간이므로, 덮개 (3)의 (ii)에 의해 정수 $k$가 있어 모든 $t \in [0, 1]$에서 $w(t) = t + k$이다. 그러면
$$
\begin{aligned}
n\bigl(\tilde v(1) - \tilde v(0)\bigr) &= w(1) - w(0) \\
&= (1 + k) - (0 + k) \\
&= 1
\end{aligned}
$$
이다.

*끝점의 차는 정수이다.* $e(\tilde v(1)) = v(1) = s(e_0(1)) = s(1) = s(e_0(0)) = v(0) = e(\tilde v(0))$이므로, 닫힌구간의 두 끝을 붙인 원의 (1)의 (ii)에 의해 $m = \tilde v(1) - \tilde v(0)$은 정수이다.

*모순.* $nm = 1$이다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)으로 다룬다. $m \le 0$이면 $0 < n$이므로 (Z2)에 의해 $nm \le 0 < 1$이다. $0 < m$이면 (Z1)에 의해 $1 \le m$이고, (Z3)에 의해 $n = n \cdot 1 \le nm$이므로 $nm \ge n \ge 2 > 1$이다. 어느 경우든 $nm \ne 1$이어서 어긋난다. 따라서 그런 $s$는 없다.

**(1).** (2)에서 $n = 2$인 경우이다.

**(3).** 연속함수 $L : \mathbb{T} \to \mathbb{C}$로서 모든 $z \in \mathbb{T}$에서 $\exp(L(z)) = z$인 것이 있다고 하자. $z \in \mathbb{T}$에서의 값이 $s(z) = \exp\bigl(\tfrac{1}{2}L(z)\bigr)$인 함수 $s : \mathbb{T} \to \mathbb{C}$를 둔다. 연산 (3)에 의해 $z$에서의 값이 $\tfrac{1}{2}L(z)$인 함수는 연속이고, [[continuity-of-complex-exponential|복소 지수함수의 연속]]의 (3)과 연속사상의 합성 (1)에 의해 $s$는 연속이다. 지수 법칙 (3)에 의해
$$
\begin{aligned}
s(z)^2 &= \exp\bigl(2 \cdot \tfrac{1}{2}L(z)\bigr) \\
&= \exp(L(z)) = z
\end{aligned}
$$
이므로 $s$는 $\mathbb{T}$ 위의 연속인 제곱근을 고른 함수이다. 이것은 (1)과 어긋난다.

**(4).** $\mathbb{T} \subseteq S \subseteq \mathbb{C}$이고 $s : S \to \mathbb{C}$가 $S$ 위의 연속인 $n$제곱근을 고른 함수라 하자($n \ge 2$). [[subspace-topology]]의 (4)에 의해 $\mathbb{T}$에 $S$의 부분공간 위상을 주어도 $\mathbb{C}$의 부분공간 위상을 주어도 같으므로, 부분공간 연속 (2)에 의해 제한 $s|_{\mathbb{T}} : \mathbb{T} \to \mathbb{C}$는 연속이고, 모든 $z \in \mathbb{T}$에서 $(s|_{\mathbb{T}}(z))^n = s(z)^n = z$이다. 이것은 (2)와 어긋난다. (1)의 경우는 $n = 2$이고, (3)의 경우도 같은 제한으로 (3)과 어긋난다. $z \in \mathbb{T}$이면 $|z| = 1 \ne 0$이므로 $z \ne 0$이고([[modulus-of-complex-number]]의 (1)), 따라서 $\mathbb{T} \subseteq \mathbb{C} - \{0\}$이어서 $S = \mathbb{C} - \{0\}$에 앞의 것을 쓸 수 있다.
:::

## 예시와 반례

:::example[음의 실수축을 빼면 제곱근이 있다]
$\Omega$를 [[principal-logarithm|주 로그]]의 것, 곧 $0$과 음의 실수를 뺀 평면이라 합시다. $z \in \Omega$에서의 값이 $s(z) = \exp\bigl(\tfrac{1}{2}\operatorname{Log} z\bigr)$인 함수는 그 항목의 (2)에 의해 $\operatorname{Log}$가 연속이므로 연속이고, 그 항목의 (3)과 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $s(z)^2 = \exp(\operatorname{Log} z) = z$입니다. 따라서 $\Omega$ 위에는 연속인 제곱근을 고른 함수가 있습니다. $-1 \in \mathbb{T}$이지만 $-1 \notin \Omega$이므로 $\Omega$는 $\mathbb{T}$를 품지 않고, (4)와 어긋나지 않습니다.
:::

:::example[반 바퀴 매개화로 고른 제곱근]
[[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iii)에 의해 $\mathbb{T}$의 원소 $z$마다 $0 \le t < 1$이고 $e(t) = z$인 실수 $t$가 하나뿐이므로, 그 $t$로 $s(z) = e(t/2)$라 두면 함수 $s : \mathbb{T} \to \mathbb{T}$가 정해집니다. 덧셈 법칙으로 $s(z)^2 = e(t) = z$이므로 $s$는 $\mathbb{T}$ 위의 제곱근을 고른 함수이고, (1)에 의해 연속일 수 없습니다. 실제로 $s(1) = e(0) = 1$이지만, $t$가 $1$보다 작으면서 $1$에 가까워지면 $z = e(t)$는 $1$에 가까워지고 $s(z) = e(t/2)$는 $e(1/2) = -1$에 가까워집니다.
:::

:::counterexample[$n = 1$이면 성립하지 않는다]
$n = 1$이면 $\mathbb{T}$의 항등함수가 연속인 $1$제곱근을 고른 함수입니다($s(z)^1 = s(z) = z$). (2)의 가정 $n \ge 2$는 증명의 마지막 단계 "$nm = 1$인 정수 $m$은 없다"에서 쓰이고, $n = 1$이면 $m = 1$이 그런 정수입니다.
:::

## 역사와 맥락

복소함수론에서 제곱근이나 로그의 **가지**(branch)를 고르는 문제가 이것입니다. 복소평면에서 $0$을 둘러싼 원이 통째로 들어 있는 곳에서는 연속인 가지를 고를 수 없고, 그래서 음의 실수축처럼 원을 끊는 반직선을 빼고 가지를 정합니다(예시 '음의 실수축을 빼면 제곱근이 있다'). 이 사이트의 주 로그 $\operatorname{Log}$도 그렇게 정의되어 있습니다. [[punctured-plane-not-simply-connected|원점을 뺀 평면은 단순연결이 아니다]]는 같은 원이 원점을 뺀 평면에서 한 점으로 줄어들 수 없다는 것을 기본군으로 말합니다.

## 확인 질문

:::check[$\mathbb{T}$ 위의 연속인 $6$제곱근을 고른 함수가 없다는 것을 (1)에서 바로 얻을 수 있는가?]
얻을 수 있습니다. $s$가 $\mathbb{T}$ 위의 연속인 $6$제곱근을 고른 함수라면 $z$에서의 값이 $s(z)^3$인 함수는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3)에 의해 연속이고 $(s(z)^3)^2 = s(z)^6 = z$이므로 연속인 제곱근을 고른 함수가 되어 (1)과 어긋납니다. 일반적으로 짝수 $n$이면 이렇게 (1)로 줄일 수 있고, (2)는 홀수 $n$까지 다룹니다.
:::

:::check[$\mathbb{T}$ 위의 연속함수 $s$로서 모든 $z \in \mathbb{T}$에서 $s(z)^2 = z^2$인 것이 있는가?]
있습니다. 항등함수 $s(z) = z$와 $s(z) = -z$가 그런 연속함수입니다. 정리가 막는 것은 $z$ 자신의 제곱근이고, $z^2$의 제곱근은 $z$를 그대로 쓰면 됩니다.
:::
