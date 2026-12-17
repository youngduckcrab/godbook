---
title: 원의 기본군
title_en: The Fundamental Group of the Circle
aliases: ["π₁(𝕋, 1) ≅ ℤ", 원의 기본군은 정수의 덧셈군, 원은 단일연결이 아니다, 닫힌 연속 경로 η_n, fundamental group of the circle, pi_1 of the circle is Z]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 정수 n 마다 원 𝕋 를 n 번 도는 닫힌 연속 경로 η_n 을 두면, 1 에서의 닫힌 연속 경로의 경로류에 0 에서 시작하는 들어올림의 끝점을 대응시키는 들어올림 대응은 원의 기본군에서 정수의 덧셈군으로 가는 동형사상이고, 그 역은 n 을 η_n 의 경로류로 보낸다. 그래서 원의 기본군은 정수의 덧셈군과 동형이고, 1 에서의 닫힌 연속 경로는 어떤 η_n 하나와 경로 호모토픽이며, 원은 단일연결이 아니다.
requires: [set, function, function-composition, injective-surjective-bijective, real-number-arithmetic, interval, complex-number, complex-field, complex-exponential-function, addition-law-of-complex-exponential, unit-circle-parametrization, continuous-map, composition-of-continuous-maps, max-metric-and-product-topology, path-connected-subsets-of-reals, circle-from-interval, continuous-path, path-connected-space, path-homotopy, groupoid-laws-for-paths, fundamental-group, change-of-base-point, simply-connected-space, covering-map, exponential-covering-of-circle, path-lifting, lifting-correspondence, group, group-homomorphism, group-isomorphism, number-groups]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Theorem fundamental-group-of-spheres, content/homotopy.tex:290–293; n = 1 의 증명, content/homotopy.tex:372–384; Homotopy 소절의 Example euclidean-path-homotopy, content/homotopy.tex:51–62"
    checked: original
    note: "출처 Theorem fundamental-group-of-spheres 는 π₁(S¹) = ℤ 와 n ≥ 2 에서 Sⁿ 이 simply-connected 라는 것을 함께 진술하고, n = 1 의 증명(372–384)은 이 항목과 같은 길을 간다. p : ℝ → S¹ 의 섬유 p⁻¹({b}) = ℤ 와 ℝ 이 simply-connected 라는 것에서 lifting correspondence φ_e : π₁(S¹, b) → ℤ (e = 0)가 전단사이고(이 항목의 (2)), γ_m(t) = (cos(2πmt), sin(2πmt)) 의 들어올림(t 에서의 값이 mt)에서 φ_e([γ_m]) = m 이며(이 항목의 (1). 출처의 γ_m 은 이 항목의 η_m 이다), 들어올림 γ̃_m 다음에 m + γ̃_n 을 이은 것이 γ_m ⋆ γ_n 의 들어올림이라는 것으로 준동형을 보인다. 출처는 모든 경로류가 어떤 [γ_m] 이라는 것을 써서 φ_e([γ_m ⋆ γ_n]) = m + n 만 확인하고, 이 항목의 (3)은 lifting-correspondence 의 (7)로 아무 두 경로류에서 바로 보인다. 379줄의 'Since φ_e was a projection' 은 앞 문장이 보인 전단사(bijective)를 가리키므로 projection 은 bijection 의 오식이다. 출처는 n ≥ 2 의 경우도 증명하지만 이 항목은 원만 다룬다. 출처 Example euclidean-path-homotopy(51–62)는 ℝⁿ 에서 같은 두 점을 잇는 두 경로 사이에 (1 − t)f + tg 로 경로 호모토피를 만들고, 시작점과 끝점이 같으면 모든 경로가 null-homotopic 이라고 적는다. 반례 '$\\mathbb{C}$ 안에서 본 $\\eta_1$'의 직선 호모토피가 같은 발상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, ω_n 의 정의와 Theorem 3.1 과 증명, p. 8"
    checked: original
    note: "출처는 3절 첫머리에서 정수 n 마다 원 위의 닫힌 경로 ω_n(s) = (cos(2πns), sin(2πns)) 를 두고(정의식의 닫는 괄호 하나가 빠져 있다), Theorem 3.1 에서 n 을 [ω_n] 으로 보내는 Φ : ℤ → π₁(S¹, 1) 이 군 동형사상이라고 진술한다. 이 항목의 η_n 이 출처의 ω_n 이고, (4)가 Theorem 3.1 이다. 이 사이트는 ω_n 을 1 의 n제곱근에 쓰므로 글자를 η 로 바꿨다. 출처의 증명은 ℝ 이 simply connected 라는 것(Example 1.9)과 Lemma 2.11 로 n 을 [p u_n] 으로 보내는 함수(u_n(t) = nt)가 전단사라는 것을 얻고, u_m 다음에 m + u_n 을 이은 경로가 0 에서 m + n 으로 가므로 Φ(m + n) = Φ(m)Φ(n) 이라는 것으로 준동형을 보인다. 이 항목은 방향을 거꾸로 하여 들어올림 대응 φ_0 이 준동형이라는 것((3))을 먼저 보이고, 그 역함수로 (4)를 얻는다."
  - ref: lebl-guide-complex-analysis
    loc: "4.5절 Homotopy version of Cauchy ★, 4.5.1 소절 Homotopy, Example 4.5.2 (p.109); 4.5.2 소절 The real definition of simply connected, Example 4.5.11 (p.113)"
    checked: original
    note: "출처 Example 4.5.2 는 열린 단위원판 𝔻 안의 닫힌 경로 γ 를 H(t, s) = (1 − s)γ(t) 로 상수 0 과 homotopic 하게 줄이고, Example 4.5.11 은 ℂ 와 𝔻 가 같은 호모토피로 simply connected 라고 적고 위 반평면에서는 H(t, s) = (1 − s)γ(t) + si 로 상수 i 로 줄인다. 반례 '$\\mathbb{C}$ 안에서 본 $\\eta_1$' 의 직선 호모토피 (1 − t)η_1(s) + t 와 같은 발상이다. 출처의 호모토피는 끝을 붙잡지 않고 상수 0 이나 i 로 가고, 이 반례의 것은 끝점 1 을 붙잡은 채 상수 1 로 가는 경로 호모토피이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
원 $\mathbb{T}$와 그 곱은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고, 함수 $e : \mathbb{R} \to \mathbb{T}$, 곧 실수 $t$에서의 값이 $e(t) = \exp(2\pi i t)$인 함수와 $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 연속 경로와 상수 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]]의 것이며, 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이다. $e$를 통한 들어올림과 $y_0$에서 시작하는 들어올림은 [[covering-map|피복 사상]]과 [[path-lifting|경로 들어올림]]의 (1)의 것이고, 들어올림 대응은 [[lifting-correspondence|들어올림 대응]]의 것이다. 군, 준동형, 동형사상, $\cong$은 [[group|군]], [[group-homomorphism|군 준동형]], [[group-isomorphism|군 동형사상]]의 것이고, $(\mathbb{Z}, +)$는 [[number-groups|수로 이루어진 군]]의 것이다. $\mathbb{Z}$는 $\mathbb{R}$의 부분집합으로 본다.

**닫힌 연속 경로 $\eta_n$.** 정수 $n$마다 $s \in [0, 1]$에서의 값이
$$
\eta_n(s) = e(ns) = \exp(2\pi i n s)
$$
인 함수 $\eta_n : [0, 1] \to \mathbb{T}$를 둔다. 기호 $\eta_n$은 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

**들어올림 대응 $\phi_0$.** [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상이고, $e(0) = 1$이다. 피복 사상 $e$와 점 $y_0 = 0$에 대한 들어올림 대응을 $\phi_0 : \pi_1(\mathbb{T}, 1) \to e^{-1}(\{1\})$로 쓴다. 곧 $1$에서의 닫힌 연속 경로 $\gamma$에 대하여 $\phi_0([\gamma])$는 $0$에서 시작하는 $\gamma$의 들어올림의 끝점이다.

다음이 성립한다.

1. ($\eta_n$) 정수 $n$마다 $\eta_n$은 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이다. $s$에서의 값이 $ns$인 함수 $[0, 1] \to \mathbb{R}$는 $0$에서 시작하는 $\eta_n$의 들어올림이고, 따라서 $\phi_0([\eta_n]) = n$이다. 또 $\eta_0$은 $1$의 상수 연속 경로이고, $\eta_1 = e_0$이며, 모든 $s \in [0, 1]$에서 $\eta_n(s) = \eta_1(s)^n$이다.
2. (전단사) $e^{-1}(\{1\}) = \mathbb{Z}$이고, $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$는 전단사이다. 따라서 $1$에서의 $\mathbb{T}$의 두 닫힌 연속 경로 $\gamma$, $\delta$가 경로 호모토픽인 것은 정확히 $\phi_0([\gamma]) = \phi_0([\delta])$일 때이고, $1$에서의 $\mathbb{T}$의 닫힌 연속 경로 $\gamma$는 $n = \phi_0([\gamma])$에 대한 $\eta_n$과 경로 호모토픽이다.
3. (동형사상) $\phi_0$은 군 $\pi_1(\mathbb{T}, 1)$에서 군 $(\mathbb{Z}, +)$로의 동형사상이다. 곧 모든 $a, b \in \pi_1(\mathbb{T}, 1)$에서 $\phi_0(ab) = \phi_0(a) + \phi_0(b)$이다.
4. (역함수) $n$을 $[\eta_n]$으로 보내는 함수 $\mathbb{Z} \to \pi_1(\mathbb{T}, 1)$은 $\phi_0$의 역함수이고, $(\mathbb{Z}, +)$에서 $\pi_1(\mathbb{T}, 1)$로의 동형사상이다. 따라서 모든 정수 $m$, $n$에서 $[\eta_m][\eta_n] = [\eta_{m+n}]$이고 $[\eta_n]^{-1} = [\eta_{-n}]$이며, $[\eta_0]$은 $\pi_1(\mathbb{T}, 1)$의 항등원이다. 또 $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$이고 $\pi_1(\mathbb{T}, 1)$은 아벨군이다.
5. (아무 들어올림으로 재기) $\gamma$가 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\tilde\gamma$가 $e$를 통한 $\gamma$의 들어올림이면(시작점은 아무것이어도 된다) $\tilde\gamma(0)$과 $\tilde\gamma(1)$은 정수이고
   $$
   \phi_0([\gamma]) = \tilde\gamma(1) - \tilde\gamma(0)
   $$
   이다.
6. (다른 밑점, 단일연결이 아니다) 모든 $z \in \mathbb{T}$에서 $\pi_1(\mathbb{T}, z) \cong \mathbb{Z}$이고 $\pi_1(\mathbb{T}, z)$는 무한군이다. 따라서 $\mathbb{T}$는 단일연결 공간이 아니다.
:::

:::english
The circle $\mathbb{T}$ and its multiplication are as in the entry on the parametrization of the circle $\mathbb{T}$, and the function $e : \mathbb{R} \to \mathbb{T}$, $e(t) = \exp(2\pi i t)$, and $e_0$ are as in the entry on gluing the ends of a closed interval into a circle. Paths and constant paths are as in the entry on continuous paths, path homotopy and path classes $[\gamma]$ as in the entry on path homotopy, and loops and the fundamental group $\pi_1(X, x_0)$ as in the entry on the fundamental group. Simply connected spaces are as in the entry on simply connected spaces. Lifts through $e$ and the lift starting at $y_0$ are as in the entries on covering maps and on path lifting (1), and the lifting correspondence is as in the entry on the lifting correspondence. Groups, homomorphisms, isomorphisms and $\cong$ are as in the entries on groups, group homomorphisms and group isomorphisms, and $(\mathbb{Z}, +)$ is as in the entry on groups of numbers. $\mathbb{Z}$ is regarded as a subset of $\mathbb{R}$.

**The loops $\eta_n$.** For each integer $n$, let $\eta_n : [0, 1] \to \mathbb{T}$ be the function with
$$
\eta_n(s) = e(ns) = \exp(2\pi i n s)
$$
for $s \in [0, 1]$. The symbol $\eta_n$ has this meaning in this entry and wherever it is cited.

**The lifting correspondence $\phi_0$.** By (1)(iii) of the entry stating that $e$ is a covering map, $e : \mathbb{R} \to \mathbb{T}$ is a covering map, and $e(0) = 1$. Write $\phi_0 : \pi_1(\mathbb{T}, 1) \to e^{-1}(\{1\})$ for the lifting correspondence of the covering map $e$ at the point $y_0 = 0$. Thus for a loop $\gamma$ at $1$, $\phi_0([\gamma])$ is the endpoint of the lift of $\gamma$ starting at $0$.

Then the following hold.

1. ($\eta_n$) For each integer $n$, $\eta_n$ is a loop in $\mathbb{T}$ at $1$. The function $[0, 1] \to \mathbb{R}$ with value $ns$ at $s$ is the lift of $\eta_n$ starting at $0$, so $\phi_0([\eta_n]) = n$. Moreover $\eta_0$ is the constant path at $1$, $\eta_1 = e_0$, and $\eta_n(s) = \eta_1(s)^n$ for all $s \in [0, 1]$.
2. (Bijection) $e^{-1}(\{1\}) = \mathbb{Z}$, and $\phi_0 : \pi_1(\mathbb{T}, 1) \to \mathbb{Z}$ is a bijection. Hence two loops $\gamma$, $\delta$ in $\mathbb{T}$ at $1$ are path homotopic exactly when $\phi_0([\gamma]) = \phi_0([\delta])$, and every loop $\gamma$ in $\mathbb{T}$ at $1$ is path homotopic to $\eta_n$ with $n = \phi_0([\gamma])$.
3. (Isomorphism) $\phi_0$ is an isomorphism from the group $\pi_1(\mathbb{T}, 1)$ to the group $(\mathbb{Z}, +)$; that is, $\phi_0(ab) = \phi_0(a) + \phi_0(b)$ for all $a, b \in \pi_1(\mathbb{T}, 1)$.
4. (Inverse) The function $\mathbb{Z} \to \pi_1(\mathbb{T}, 1)$ sending $n$ to $[\eta_n]$ is the inverse of $\phi_0$ and is an isomorphism from $(\mathbb{Z}, +)$ to $\pi_1(\mathbb{T}, 1)$. Hence $[\eta_m][\eta_n] = [\eta_{m+n}]$ and $[\eta_n]^{-1} = [\eta_{-n}]$ for all integers $m$, $n$, and $[\eta_0]$ is the identity of $\pi_1(\mathbb{T}, 1)$. Also $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$, and $\pi_1(\mathbb{T}, 1)$ is abelian.
5. (Measuring with any lift) If $\gamma$ is a loop in $\mathbb{T}$ at $1$ and $\tilde\gamma$ is a lift of $\gamma$ through $e$ (starting anywhere), then $\tilde\gamma(0)$ and $\tilde\gamma(1)$ are integers and
   $$
   \phi_0([\gamma]) = \tilde\gamma(1) - \tilde\gamma(0).
   $$
6. (Other base points; not simply connected) For every $z \in \mathbb{T}$, $\pi_1(\mathbb{T}, z) \cong \mathbb{Z}$ and $\pi_1(\mathbb{T}, z)$ is an infinite group. Hence $\mathbb{T}$ is not simply connected.
:::

## 직관

$e$는 실직선을 원에 감는 용수철이므로, $1$에서 출발해 원을 돌다 $1$로 돌아오는 닫힌 연속 경로를 직선으로 끌어올리면 출발점 $0$에서 정수 하나만큼 떨어진 곳에서 끝납니다. 그 정수가 "원을 몇 바퀴 돌았는가"입니다. 시계 반대 방향으로 돈 만큼 더하고 시계 방향으로 돈 만큼 빼므로, 한 바퀴 돌았다가 되돌아오면 $0$입니다.

4단원의 들어올림 대응이 이 정수가 경로류만으로 정해진다는 것(경로 호모토피로 바꾸어도 끝점이 같다)과, 실직선이 단일연결이어서 끝점이 같으면 경로류도 같다는 것을 이미 말해 줍니다. 이 항목이 더하는 것은 곱입니다. 두 닫힌 연속 경로를 이으면, 첫째를 $0$에서 들어올려 $m$에서 끝낸 뒤 둘째를 $m$에서부터 들어올려야 하는데, 용수철은 정수만큼 옮겨도 같은 모양이므로 둘째의 들어올림은 $0$에서 시작한 것을 $m$만큼 옮긴 것입니다. 그래서 바퀴 수가 더해집니다.

$\eta_n$은 원을 고른 빠르기로 $n$바퀴 도는 닫힌 연속 경로이고, (2)와 (4)는 $1$에서의 닫힌 연속 경로가 아무리 구불구불해도 바퀴 수만 같으면 $\eta_n$으로 펼 수 있다는 것을 말합니다. $n \ne 0$이면 $\eta_n$은 원 안에서 한 점으로 오므릴 수 없으므로, 원은 단일연결이 아닙니다.

## 증명

:::idea
들어올림 대응 $\phi_0$은 4단원에서 이미 전단사입니다. 준동형임은 들어올림 대응의 곱의 진술과, $e$의 들어올림에 정수를 더해도 들어올림이라는 것에서 나옵니다. 나머지는 동형사상의 역함수와 밑점 바꾸기로 옮기는 일입니다.
:::

:::hint
(3): $a = [\gamma]$, $b = [\delta]$이고 $\tilde\delta$가 $0$에서 시작하는 $\delta$의 들어올림이면, $s$에서의 값이 $\tilde\delta(s) + \phi_0(a)$인 함수는 어디에서 시작하는 $\delta$의 들어올림입니까?
:::

:::proof
아래에서 "원 (1)의 (ii)"는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호, "피복 (2)"는 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 번호, "경로 들어올림 (1)"은 [[path-lifting|경로 들어올림]]의 번호, "대응 (4)"는 [[lifting-correspondence|들어올림 대응]]의 번호이다.

**(1).** [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)을 $x = 0$, $y = n$에 쓰면, $s$에서의 값이 $0 + s(n - 0) = ns$인 함수 $\lambda_n : [0, 1] \to \mathbb{R}$는 $0$에서 $n$으로 가는 연속 경로이다. 모든 $s$에서 $e(\lambda_n(s)) = e(ns) = \eta_n(s)$이므로 $\eta_n = e \circ \lambda_n$이고, 원 (1)의 (i)에 의해 $e$가 연속이므로 [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $\eta_n$은 연속, 곧 $\mathbb{T}$의 연속 경로이다. 원 (1)의 (ii)에 의해 $\eta_n(0) = e(0) = 1$이고 $\eta_n(1) = e(0 + n) = e(0) = 1$이므로 $\eta_n$은 $1$에서의 닫힌 연속 경로이다. $\lambda_n$은 연속이고 $e \circ \lambda_n = \eta_n$이며 $\lambda_n(0) = 0$이므로, 경로 들어올림 (1)의 유일성에 의해 $\lambda_n$은 $0$에서 시작하는 $\eta_n$의 들어올림이고, $\phi_0$의 정의에 의해 $\phi_0([\eta_n]) = \lambda_n(1) = n$이다.

$n = 0$이면 모든 $s$에서 $\eta_0(s) = e(0) = 1$이므로 $\eta_0$은 $1$의 상수 연속 경로이다. $n = 1$이면 모든 $s \in [0, 1]$에서 $\eta_1(s) = e(s) = e_0(s)$이고 두 함수의 정의역과 공역이 같으므로 $\eta_1 = e_0$이다. [[complex-field]]의 계산으로 $2\pi i (ns) = n(2\pi i s)$이므로 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\eta_n(s) = \exp(n(2\pi i s)) = \exp(2\pi i s)^n = \eta_1(s)^n$이다.

**(2).** 원 (1)의 (ii)에 의해 실수 $s$에서 $e(s) = 1 = e(0)$인 것은 정확히 $s = s - 0 \in \mathbb{Z}$일 때이므로 $e^{-1}(\{1\}) = \mathbb{Z}$이다. [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 $\mathbb{R}$은 단일연결 공간이므로, 그 정의에 의해 $\mathbb{R}$은 경로연결이고 $\pi_1(\mathbb{R}, 0)$의 원소는 하나뿐이다. 따라서 대응 (4)에 의해 $\phi_0$은 전단사이다.

$\gamma$, $\delta$가 $1$에서의 닫힌 연속 경로이면, [[fundamental-group]]의 (1)에 의해 $[\gamma] = [\delta]$인 것은 정확히 $\gamma$가 $\delta$와 경로 호모토픽일 때이다. $\phi_0$이 단사이므로 $[\gamma] = [\delta]$인 것은 정확히 $\phi_0([\gamma]) = \phi_0([\delta])$일 때이다. $n = \phi_0([\gamma])$이면 (1)에 의해 $\phi_0([\eta_n]) = n = \phi_0([\gamma])$이므로 $\gamma$는 $\eta_n$과 경로 호모토픽이다.

**(3).** [[fundamental-group]]의 (3)에 의해 $\pi_1(\mathbb{T}, 1)$은 군이고, [[number-groups|수로 이루어진 군]]의 (1)에 의해 $(\mathbb{Z}, +)$는 군이다. $a, b \in \pi_1(\mathbb{T}, 1)$이라 하고 $a = [\gamma]$, $b = [\delta]$인 $1$에서의 닫힌 연속 경로 $\gamma$, $\delta$를 잡는다. $m = \phi_0(a)$로 두면 (2)에 의해 $m$은 정수이다. $\tilde\delta$를 $0$에서 시작하는 $\delta$의 들어올림이라 하면, 경로 들어올림 (1)에 의해 그런 $\tilde\delta$가 있고 $\phi_0$의 정의에 의해 $\tilde\delta(1) = \phi_0(b)$이다.

피복 (2)에 의해 $s$에서의 값이 $\tilde\delta(s) + m$인 함수 $\tilde\delta + m$은 $e$를 통한 $\delta$의 들어올림이고, 그 시작점은 $\tilde\delta(0) + m = m$이다. 경로 들어올림 (1)의 유일성에 의해 $\tilde\delta + m$은 $m = \phi_0(a)$에서 시작하는 $\delta$의 들어올림이다. 대응 (7)에 의해 $\phi_0(ab)$는 그 끝점이므로
$$
\begin{aligned}
\phi_0(ab) &= \tilde\delta(1) + m \\
&= \phi_0(b) + \phi_0(a) \\
&= \phi_0(a) + \phi_0(b)
\end{aligned}
$$
이다. 따라서 $\phi_0$은 $\pi_1(\mathbb{T}, 1)$에서 $(\mathbb{Z}, +)$로의 준동형이고([[group-homomorphism|군 준동형]]의 정의를 (6)의 덧셈 표기로 읽는다), (2)에 의해 전단사이므로 [[group-isomorphism|군 동형사상]]의 정의에 의해 동형사상이다.

**(4).** [[group-isomorphism|군 동형사상]]의 (1)에 의해 $\phi_0$의 역함수 $\phi_0^{-1} : \mathbb{Z} \to \pi_1(\mathbb{T}, 1)$이 있고 동형사상이다. (1)에 의해 $\phi_0([\eta_n]) = n$이므로 $\phi_0^{-1}(n) = [\eta_n]$이다. 곧 $n$을 $[\eta_n]$으로 보내는 함수는 $\phi_0^{-1}$이다. $\phi_0^{-1}$이 준동형이므로 $[\eta_m][\eta_n] = \phi_0^{-1}(m)\,\phi_0^{-1}(n) = \phi_0^{-1}(m + n) = [\eta_{m+n}]$이다. [[group-homomorphism|군 준동형]]의 (1)과 (2)를 (6)의 덧셈 표기로 읽으면 $\phi_0^{-1}(0)$은 항등원이고 $\phi_0^{-1}(-n) = \phi_0^{-1}(n)^{-1}$이므로, $[\eta_0]$은 항등원이고 $[\eta_n]^{-1} = [\eta_{-n}]$이다. 동형사상 $\phi_0$이 있으므로 $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$이고, $(\mathbb{Z}, +)$가 아벨군이므로 [[group-isomorphism|군 동형사상]]의 (3)의 (i)에 의해 $\pi_1(\mathbb{T}, 1)$은 아벨군이다.

**(5).** $e(\tilde\gamma(0)) = \gamma(0) = 1$이고 $e(\tilde\gamma(1)) = \gamma(1) = 1$이므로 (2)에 의해 $\tilde\gamma(0)$과 $\tilde\gamma(1)$은 정수이다. $k = -\tilde\gamma(0)$로 두면 $k$는 정수이고, 피복 (2)에 의해 $s$에서의 값이 $\tilde\gamma(s) + k$인 함수는 $\gamma$의 들어올림이며 그 시작점은 $0$이다. 경로 들어올림 (1)의 유일성에 의해 이것은 $0$에서 시작하는 $\gamma$의 들어올림이므로 $\phi_0([\gamma]) = \tilde\gamma(1) + k = \tilde\gamma(1) - \tilde\gamma(0)$이다.

**(6).** 원 (4)에 의해 $\mathbb{T}$는 경로연결이므로 [[change-of-base-point|밑점 바꾸기]]의 (7)에 의해 $\pi_1(\mathbb{T}, z) \cong \pi_1(\mathbb{T}, 1)$이고, (4)와 [[group-isomorphism|군 동형사상]]의 (2)의 추이에 의해 $\pi_1(\mathbb{T}, z) \cong \mathbb{Z}$이다. [[number-groups|수로 이루어진 군]]의 (1)에 의해 $(\mathbb{Z}, +)$는 무한군이므로 [[group-isomorphism|군 동형사상]]의 (3)의 (iii)에 의해 $\pi_1(\mathbb{T}, z)$는 무한군이다. 특히 $\pi_1(\mathbb{T}, 1)$의 원소는 하나뿐이 아니므로(예컨대 (1)에 의해 $\phi_0([\eta_0]) = 0 \ne 1 = \phi_0([\eta_1])$이어서 $[\eta_0] \ne [\eta_1]$이다) [[simply-connected-space|단일연결 공간]]의 정의의 (ii)가 $x_0 = 1$에서 성립하지 않고, $\mathbb{T}$는 단일연결 공간이 아니다.
:::

## 예시와 반례

:::example[닫힌 연속 경로 $e(s^2)$]
$\gamma(s) = e(s^2)$로 정한 $\gamma : [0, 1] \to \mathbb{T}$를 봅니다. $s$를 $s^2$으로 보내는 함수 $\sigma : [0, 1] \to \mathbb{R}$는 연속이고([[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)) $e \circ \sigma = \gamma$이므로, [[composition-of-continuous-maps|연속사상의 합성]]의 (1)에 의해 $\gamma$는 연속이고 $\sigma$는 $\gamma$의 들어올림입니다. $\gamma(0) = e(0) = 1$, $\gamma(1) = e(1) = 1$이므로 $\gamma$는 $1$에서의 닫힌 연속 경로입니다. $\sigma(0) = 0$이므로 $\phi_0([\gamma]) = \sigma(1) = 1$이고, (2)에 의해 $\gamma$는 $\eta_1$과 경로 호모토픽입니다.

$\gamma$는 처음에는 느리게, 나중에는 빠르게 돌지만 바퀴 수는 $\eta_1$과 같이 한 바퀴입니다. 실제로 $\sigma$와 $s$에서의 값이 $s$인 들어올림은 둘 다 $0$에서 $1$로 가는 $\mathbb{R}$의 연속 경로이므로 [[path-homotopy|경로 호모토피와 경로류]]의 (2)에 의해 그 사이의 직선 호모토피 $(1 - t)s^2 + ts$는 경로 호모토피이고, 같은 항목의 (3)에 의해 그것을 $e$와 합성한 것이 $\gamma$에서 $\eta_1$로의 경로 호모토피입니다.
:::

:::example[$\eta_2$를 거꾸로 가는 연속 경로]
$s \in [0, 1]$이면 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
\eta_2^-(s) &= \eta_2(1 - s) = e(2 - 2s) \\
&= e(-2s) = \eta_{-2}(s)
\end{aligned}
$$
이므로 $\eta_2^- = \eta_{-2}$입니다. [[fundamental-group]]의 (3)에 의해 $[\eta_2]^{-1} = [\eta_2^-] = [\eta_{-2}]$이고, 이것은 (4)의 $[\eta_n]^{-1} = [\eta_{-n}]$을 $n = 2$에서 함수의 등식으로 확인한 것입니다. 한편 $\eta_2 \ast \eta_{-2}$는 상수 연속 경로가 아니지만 (4)에 의해 그 경로류는 항등원 $[\eta_0]$입니다.
:::

:::counterexample[$\mathbb{C}$ 안에서 본 $\eta_1$]
$\eta_1$의 값은 모두 $\mathbb{T} \subseteq \mathbb{C}$에 들므로 [[continuous-path]]의 (5)에 의해 $\eta_1$은 $\mathbb{C}$의 연속 경로이기도 합니다. [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 $\mathbb{C}$는 단일연결 공간이므로, $\mathbb{C}$ 안에서는 $\eta_1$이 $1$의 상수 연속 경로 $\eta_0$과 경로 호모토픽입니다([[path-homotopy|경로 호모토피와 경로류]]의 (2)에 의해 직선 호모토피 $(1 - t)\eta_1(s) + t$가 그런 경로 호모토피이고, 그 값은 원판을 가로지릅니다). 그러나 (2)에 의해 $\phi_0([\eta_1]) = 1 \ne 0 = \phi_0([\eta_0])$이므로 $\mathbb{T}$ 안에서는 둘이 경로 호모토픽이 아닙니다. 경로 호모토픽인지는 어느 공간 안에서 따지는가에 따라 달라집니다.
:::

## 확인 질문

:::check[$\eta_3 \ast \eta_{-1}$의 경로류는 무엇인가?]
[[fundamental-group]]의 (2)에 의해 $[\eta_3 \ast \eta_{-1}] = [\eta_3][\eta_{-1}]$이고, (4)에 의해 이것은 $[\eta_{3 + (-1)}] = [\eta_2]$입니다. (3)으로 보면 $\phi_0([\eta_3 \ast \eta_{-1}]) = 3 + (-1) = 2$입니다. 직접 들어올리면, $0$에서 시작하는 $\eta_3$의 들어올림은 $s$에서의 값이 $3s$인 함수여서 $3$에서 끝나고, $3$에서 시작하는 $\eta_{-1}$의 들어올림은 $s$에서의 값이 $3 - s$인 함수여서 $2$에서 끝납니다([[exponential-covering-of-circle|e 는 피복 사상이다]]의 (2)와 [[path-lifting|경로 들어올림]]의 (1), [[continuous-path]]의 (3)의 식과 [[path-lifting|경로 들어올림]]의 (2)).
:::

:::check[$\mathbb{T}$에서 점 $-1$을 뺀 공간은 단일연결인가?]
그렇습니다. $U_1 = \mathbb{T} - \{-1\}$이고 $V_0 = (-\tfrac{1}{2}, \tfrac{1}{2})$이면 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (ii)에 의해 $e$를 $V_0$으로 제한하고 공역을 $U_1$로 둔 함수는 위상동형사상입니다. [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 구간 $V_0$은 단일연결 공간이고, 같은 항목의 (3)에 의해 $U_1$도 단일연결 공간입니다. 점 하나를 빼면 $\eta_1$처럼 원을 한 바퀴 도는 닫힌 연속 경로는 그 안에 없습니다.
:::
