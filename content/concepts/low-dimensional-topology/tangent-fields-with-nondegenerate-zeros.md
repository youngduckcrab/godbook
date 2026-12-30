---
title: 영점이 모두 비퇴화인 접벡터장
title_en: "Tangent Vector Fields with Only Nondegenerate Zeros"
aliases: ["비퇴화 영점만 갖는 접벡터장", "상수 벡터의 사영", "projection of a constant vector", "nondegenerate vector field"]
kind: theorem
field: low-dimensional-topology
msc: ["57R25", "57R35"]
level: undergrad
summary: "상수 벡터 a 를 다양체의 점마다 접공간에 직교사영하면 접벡터장이 나온다. 그 영점이 비퇴화인지는 점과 법벡터의 쌍을 법벡터로 보내는 사상의 정칙점인지와 같고, 사드 정리에 의해 거의 모든 a 에서 영점이 모두 비퇴화이다. 따라서 콤팩트 다양체에는 영점이 모두 비퇴화이고 유한 개인 접벡터장이 있다."
requires: [tangent-vector-field-on-a-manifold, tubular-neighbourhood-theorem, local-parametrization-of-a-manifold, regular-value-of-a-smooth-map, dense-subset, index-of-an-isolated-zero, hessian-matrix, compact-space, derivative-of-a-map-between-manifolds, differentiation-rules-in-rn, positive-definite-matrix, determinant-of-product, injective-iff-surjective-equal-dimension, tangent-space-of-a-manifold, sard-theorem-for-manifolds]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "5.11절, Theorem 5.35, Corollary 5.36, Lemma 5.37, p. 118–120; Lemma 12.6, p. 220–221; 14장 첫머리, p. 237; Theorem 14.4 의 증명, p. 239–240"
    checked: original
    note: "출처는 접다발에서 영단면과 횡단하는 단면, 곧 비퇴화 영점만 갖는 접벡터장으로 오일러–푸앵카레 특성수를 셈하고, 그런 단면이 있다는 것은 횡단성의 일반론에서 얻는다(Lemma 12.6). 이 항목은 횡단성을 쓰지 않고, 상수 벡터의 사영만으로 그런 접벡터장을 얻는다. Corollary 5.36 의 (1)은 콤팩트 다양체로 제한한 것이 모스 함수가 되는 일차함수 전체가 조밀한 열린집합을 품는다는 것이다. v_a 는 일차함수 ⟨a, x⟩ 를 M 으로 제한한 것의 기울기 벡터장이므로 (4)의 (ii)와 같은 내용이다. 출처는 국소좌표에서 미분의 정칙값에 사드 정리를 쓰고, 이 항목은 법벡터의 집합에서 법벡터 성분으로 가는 사상의 정칙값에 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
매끄러운 접벡터장, 영점, 비퇴화 영점, 지표 $\operatorname{ind}_p$, 옮긴 벡터장 $v_\psi$와 접벡터장 $v_a$는 [[tangent-vector-field-on-a-manifold|다양체 위의 매끄러운 접벡터장]]의 것이다. 곧 $v_a(p) = \operatorname{proj}_{T_pM}a$이다. 법벡터의 집합 $E(M) = \{p \frown w : p \in M,\ w \in (T_pM)^\perp\}$은 [[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 것이고, 그 (1)에 의해 $N$차원 다양체이다. 국소 매개화는 [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]], 정칙점과 정칙값은 [[regular-value-of-a-smooth-map|정칙점과 정칙값]], 조밀한 부분집합은 [[dense-subset]], $0$이 아닌 실수의 부호 $\operatorname{sgn}$은 [[index-of-an-isolated-zero|고립 영점의 지표]]의 것이다. $N$은 자연수, $m$은 $0$ 이상인 정수, $M \subseteq \mathbb{R}^N$은 $m$차원 다양체이다. $M$은 공집합이어도 된다.
$$
\begin{aligned}
&\pi : E(M) \to \mathbb{R}^N, \\
&\pi(p \frown w) = w
\end{aligned}
$$
로 정한다. $\pi$는 매끄럽다. $a \in \mathbb{R}^N$이라 하자. 다음이 성립한다.

1. (영점과 역상) $p \in M$에서 $v_a(p) = 0_{\mathbb{R}^N}$인 것은 정확히 $a \in (T_pM)^\perp$일 때이고, 또 정확히 $p \frown a \in E(M)$일 때이다. 따라서 $p$를 $p \frown a$로 보내는 것은 $v_a$의 영점 전체에서 $\pi^{-1}(a)$로의 전단사이다.
2. (비퇴화 영점과 정칙점) $p$가 $v_a$의 영점이라 하자. $p$가 $v_a$의 비퇴화 영점인 것은 정확히 $p \frown a$가 $\pi$의 정칙점일 때이다. $m = 0$이면 모든 $p \in M$에서 두 조건이 모두 성립한다.
3. (행렬로 쓴 꼴) $m \ge 1$이고 $p$가 $v_a$의 영점이며 $\psi : U \to \mathbb{R}^N$이 $M$의 국소 매개화이고 $\psi(u) = p$라 하자. $(i, j)$ 성분이 차례로
   $$
   \begin{aligned}
   G_{i,j} &= \langle \partial_i\psi(u), \partial_j\psi(u) \rangle, \\
   H_{i,j} &= \langle a, \partial_j\partial_i\psi(u) \rangle
   \end{aligned}
   $$
   인 $m \times m$ 행렬 $G$와 $H$를 두자. $H$는 $U$의 점 $x$에서의 값이 $\langle a, \psi(x) \rangle$인 함수의 $u$에서의 [[hessian-matrix|헤세 행렬]]이다. $\det G > 0$이고
   $$
   G\,[D(v_a)_\psi(u)] = H
   $$
   이다. $p$가 비퇴화 영점인 것은 정확히 $\det H \ne 0$일 때이고, 이때 $\operatorname{ind}_p(v_a) = \operatorname{sgn} \det H$이다.
4. (거의 모든 방향에서 비퇴화)
   - (i) $v_a$의 영점이 모두 비퇴화인 것은 정확히 $a$가 $\pi$의 정칙값일 때이다. 이런 $a$ 전체의 집합은 $\mathbb{R}^N$에서 조밀하다.
   - (ii) $M$이 [[compact-space|콤팩트]]이면 (i)의 집합은 $\mathbb{R}^N$의 열린집합이기도 하고, 이런 $a$에서 $v_a$의 영점은 유한 개이다.
5. (있다) $M$이 콤팩트이면, 영점이 모두 비퇴화이고 유한 개인 매끄러운 접벡터장이 $M$ 위에 있다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be an $m$-manifold, $v_a$ the tangent field obtained by projecting the constant vector $a$ to the tangent spaces, and $\pi : E(M) \to \mathbb{R}^N$ the map $\pi(p \frown w) = w$ on the set of normal vectors.

1. $v_a(p) = 0$ if and only if $p \frown a \in E(M)$, so the zeros of $v_a$ correspond to $\pi^{-1}(a)$.
2. A zero $p$ of $v_a$ is nondegenerate if and only if $p \frown a$ is a regular point of $\pi$.
3. In a parametrization, $G\,[D(v_a)_\psi(u)] = H$, where $G$ is the Gram matrix of the $\partial_i\psi(u)$ and $H$ is the Hessian of $\langle a, \psi \rangle$. The zero is nondegenerate if and only if $\det H \ne 0$, and then its index is $\operatorname{sgn} \det H$.
4. All zeros of $v_a$ are nondegenerate if and only if $a$ is a regular value of $\pi$. Such $a$ are dense, and for compact $M$ they form an open set and $v_a$ has finitely many zeros.
5. Every compact manifold carries a smooth tangent field with finitely many zeros, all nondegenerate.
:::

## 직관

언덕이 많은 땅에 일정한 바람이 한 방향으로 분다고 합시다. 땅 위의 바람개비는 땅에 붙은 성분, 곧 바람을 그 자리의 땅에 사영한 만큼만 느낍니다. 바람이 땅에 수직으로 내리꽂히는 자리에서는 땅에 붙은 성분이 없으므로 바람개비가 멎습니다. 이것이 $v_a$의 영점입니다. 바람의 방향 $a$가 그 자리의 법벡터가 되는 곳이라고 말해도 같습니다.

그래서 영점을 찾는 일은 "법벡터가 $a$인 점을 찾아라"는 문제가 되고, 점과 법벡터의 쌍을 모두 모은 다양체 $E(M)$에서 법벡터만 읽는 사상 $\pi$의 역상을 구하는 일이 됩니다. 땅이 그 자리에서 제대로 굽어 있으면 바람의 방향을 조금 바꿀 때 멎는 자리도 조금만 움직입니다. 이런 영점이 비퇴화입니다. 평평한 데가 있으면 한꺼번에 넓은 곳에서 멎기도 합니다. 사드 정리는 그런 나쁜 방향이 드물다고 말해 줍니다.

(3)은 셈하는 방법입니다. $\langle a, \psi \rangle$는 $a$ 방향으로 잰 높이이고, 그 헤세 행렬의 행렬식의 부호가 지표입니다. 바람이 똑바로 위로 분다고 하면 산꼭대기와 골짜기 바닥, 고개에서 바람개비가 멎고, 곡면에서는 꼭대기와 바닥의 지표가 $1$, 고개의 지표가 $-1$입니다.

## 증명

:::idea
$B^TB\,(v_a)_\psi = B^Ta$를 영점에서 미분하면 (3)의 등식이 나온다. 한편 $\pi$의 미분의 핵은 [[tubular-neighbourhood-theorem|콤팩트 다양체의 관 근방]]의 (2)의 (ii)에 의해 $H\xi = 0$인 $\xi$로 적힌다. 두 셈에 같은 행렬 $H$가 나타나므로 비퇴화 영점과 정칙점이 같은 말이다.
:::

:::hint
$\langle \partial_i\psi(x), a \rangle$를 $x_j$로 편미분한 것과, $B(x)^TB(x)(v_a)_\psi(x)$의 $i$번째 성분을 $x_j$로 편미분한 것을 $x = u$에서 견주어 보라. $(v_a)_\psi(u) = 0$이면 무엇이 사라지는가?
:::

:::hint
$E(M)$과 $\mathbb{R}^N$의 차원은 같다. $\pi$의 미분이 전사인지 알려면 핵만 보면 되는가?
:::

:::proof
$0$은 그 자리에 맞는 영벡터를 뜻한다. $\pi$는 선형사상 $\mathbb{R}^{2N} \to \mathbb{R}^N$의 제한이므로 매끄럽고, 그 미분은 $v \frown w$를 $w$로 보낸다([[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)).

**(1).** $\operatorname{proj}_{T_pM}a = 0$인 것은 정확히 $a - 0$이 $T_pM$과 직교할 때이다. 뒤의 말은 $E(M)$의 정의이다. $\pi^{-1}(a)$의 원소는 $p \frown a \in E(M)$ 꼴이다.

**(3).** $x \in U$에서 $D\psi(x)$의 행렬을 $B(x)$로 쓰고 $g = (v_a)_\psi$로 쓴다. $a - B(x)g(x) = a - v_a(\psi(x))$는 $B(x)$의 열과 직교하므로
$$
B(x)^TB(x)\,g(x) = B(x)^Ta
$$
이다. $i$번째 성분은
$$
\begin{aligned}
&\langle \partial_i\psi(x), \partial_1\psi(x) \rangle g_1(x) + \cdots \\
&\quad + \langle \partial_i\psi(x), \partial_m\psi(x) \rangle g_m(x) \\
&= \langle a, \partial_i\psi(x) \rangle
\end{aligned}
$$
이다. 양쪽을 $x_j$로 편미분하고([[differentiation-rules-in-rn|전미분의 규칙]]의 (4)) $x = u$로 둔다. $g(u) = 0$이므로 왼쪽에서 내적을 미분한 항은 모두 $0$이고, $\partial_jg_l(u)$가 붙은 항만 남아 그 합은 $G\,[Dg(u)]$의 $(i, j)$ 성분이다. 오른쪽은 $\langle a, \partial_j\partial_i\psi(u) \rangle = H_{i,j}$이다. 따라서 $G\,[Dg(u)] = H$이다. $x$에서의 값이 $\langle a, \psi(x) \rangle$인 함수의 이계 편도함수 $\partial_j\partial_i$의 값이 $\langle a, \partial_j\partial_i\psi(x) \rangle$이므로 $H$는 그 헤세 행렬이다.

$\partial_1\psi(u), \dots, \partial_m\psi(u)$는 일차독립이므로 $G = B(u)^TB(u)$는 양의 정부호이고 $\det G > 0$이다([[positive-definite-matrix|양의 정부호 행렬]]의 (9)와 (6)의 (i)). [[determinant-of-product|곱의 행렬식]]에 의해 $\det Dg(u)$와 $\det H$는 부호가 같거나 둘 다 $0$이다. 다양체 위의 매끄러운 접벡터장의 (3)의 (iii)이 나머지를 준다.

**(2).** $m \ge 1$이라 하고 (3)의 $\psi$, $u$, $H$를 쓴다. 콤팩트 다양체의 관 근방의 (2)의 (ii)에 의해 $T_{p \frown a}E(M)$은, $\xi \in \mathbb{R}^m$과 $\eta \in \mathbb{R}^N$이 모든 $i$에서
$$
\begin{aligned}
&\langle \eta, \partial_i\psi(u) \rangle + \xi_1H_{i,1} + \cdots \\
&\quad + \xi_mH_{i,m} = 0
\end{aligned}
$$
을 만족하는 $D\psi(u)\xi \frown \eta$ 전체의 집합이다. $d_{p \frown a}\pi$는 $D\psi(u)\xi \frown \eta$를 $\eta$로 보내므로, 그 핵은 $H\xi = 0$인 $\xi$에 대한 $D\psi(u)\xi \frown 0$ 전체의 집합이다. $D\psi(u)$는 단사이므로 핵이 $\{0\}$인 것은 정확히 $H$가 가역일 때이다. $E(M)$과 $\mathbb{R}^N$의 차원은 모두 $N$이므로, 핵이 $\{0\}$인 것은 정확히 $d_{p \frown a}\pi$가 전사일 때이다([[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]). (3)과 합하면 주장이 된다.

$m = 0$이면 $p$는 비퇴화 영점이다(다양체 위의 매끄러운 접벡터장의 (3)의 (iv)). 이때 $T_pM = \{0\}$이므로 $E(M) = M \frown \mathbb{R}^N$이고, 그 접공간은 $\{0 \frown \eta : \eta \in \mathbb{R}^N\}$이며([[tangent-space-of-a-manifold|다양체의 접공간]]의 (5), (6)) $\pi$의 미분은 전사이다.

**(4).** (i) $\pi^{-1}(a)$의 점은 (1)에 의해 $v_a$의 영점 $p$에 대한 $p \frown a$이다. (2)에 의해 이 점들이 모두 정칙점인 것은 정확히 $v_a$의 영점이 모두 비퇴화일 때이다. 조밀한 것은 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (3)이다.

(ii) $a$를 $\pi$의 정칙값이라 하고 $R = \lVert a \rVert + 1$로 둔다. $M$이 콤팩트이므로
$$
\begin{aligned}
&L = \{p \frown w \in E(M) : \\
&\quad \lVert w \rVert \le R\}
\end{aligned}
$$
은 콤팩트이다(콤팩트 다양체의 관 근방의 (1)). $\pi$의 임계점의 집합을 $C_\pi$라 하면 정칙값은 조밀하다의 (4)에 의해 $\mathbb{R}^N - \pi(C_\pi \cap L)$은 열린집합이다. $\lVert a' \rVert < R$이면 $\pi^{-1}(a') \subseteq L$이므로, 이런 $a'$이 $\pi$의 정칙값인 것은 정확히 $a' \notin \pi(C_\pi \cap L)$일 때이다. 따라서 $B(0, R)$에 드는 정칙값 전체는 $a$를 품는 열린집합이다. 영점이 유한 개인 것은 다양체 위의 매끄러운 접벡터장의 (4)이다.

**(5).** (4)의 (i)의 집합은 $\mathbb{R}^N$에서 조밀하므로 공집합이 아니다. 그 원소 $a$의 $v_a$가 (4)의 (ii)에 의해 구하는 접벡터장이다. $M = \emptyset$이면 영점이 없고 주장은 분명하다.
:::

## 예시와 반례

:::example[구면]
$\mathbb{S}^n$ ($n \ge 1$)에서 $v_a(x) = a - \langle a, x \rangle x$입니다. $a \ne 0$이면 영점은 $\lVert a \rVert^{-1}a$와 $-\lVert a \rVert^{-1}a$ 둘이고, 접공간에서 미분은 차례로 $-\lVert a \rVert$와 $\lVert a \rVert$를 곱하는 사상이라 둘 다 비퇴화입니다. $a = 0$이면 모든 점이 영점이고 하나도 비퇴화가 아닙니다. 구면에서 나쁜 $a$는 $0$ 하나뿐입니다.
:::

:::example[누워 있는 원환면]
$T = \{x \in \mathbb{R}^3 : (\sqrt{x_1^2 + x_2^2} - 2)^2 + x_3^2 = 1\}$에서 $a = e_1$로 두면 영점은 $(3, 0, 0)$, $(1, 0, 0)$, $(-1, 0, 0)$, $(-3, 0, 0)$ 넷입니다. $e_1$ 방향의 높이로 보면 차례로 꼭대기, 고개, 고개, 바닥이고 지표는 $1$, $-1$, $-1$, $1$, 합은 $0$입니다.

$a = e_3$은 나쁜 방향입니다. $T$를 탁자에 눕혔을 때 탁자에 닿는 원과 맨 위의 원 전체가 영점이 됩니다. 사드 정리에 의해 $e_3$에 얼마든지 가까운 좋은 $a$가 있습니다.
:::

:::counterexample[콤팩트가 아니면 영점이 무한히 많을 수 있다]
$M = \{(t, \sin t) : t \in \mathbb{R}\} \subseteq \mathbb{R}^2$이고 $a = e_2$라 합시다. 영점은 접선이 가로인 점, 곧 $\cos t = 0$인 점이고 무한히 많습니다. 매개화 $\psi(te_1) = (t, \sin t)$에서 $H$는 $1 \times 1$ 행렬이고 성분은 $-\sin t$, 곧 $1$이나 $-1$이므로 모든 영점이 비퇴화입니다. (4)의 (i)은 이 $M$에서도 성립하지만 유한하다는 (ii)의 결론은 콤팩트라는 가정에서 나옵니다.
:::

## 확인 질문

:::check[$M$이 평면 $\{x \in \mathbb{R}^3 : x_3 = 0\}$이면 $v_a$의 영점이 모두 비퇴화인 $a$는 어떤 것인가?]
$v_a = (a_1, a_2, 0)$은 상수입니다. $(a_1, a_2) \ne (0, 0)$이면 영점이 없으므로 조건이 성립합니다. $a = (0, 0, a_3)$이면 모든 점이 영점이고 미분이 영사상이므로 비퇴화가 아닙니다. 좋은 $a$는 직선 하나를 뺀 나머지 전체이고, 과연 조밀합니다.
:::

:::check[(3)에서 $\det G$가 양수라는 것은 무엇을 위해 필요한가?]
지표가 $\det H$의 부호와 같다고 말하기 위해서입니다. $G$가 가역이라는 것만 알면 비퇴화인지는 $H$로 판정할 수 있지만 부호는 $\det G$의 부호만큼 달라질 수 있습니다.
:::
