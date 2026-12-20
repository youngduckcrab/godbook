---
title: 쌍대공간과 쌍대기저
title_en: Dual Space and Dual Basis
aliases: [쌍대공간, 쌍대기저, 선형 범함수, 이중 쌍대, 이중 쌍대 사상, dual space, dual basis, linear functional, double dual, V^∨]
kind: definition
field: linear-algebra
msc: ["15A04", "15A03"]
level: undergrad
summary: "체 F 위의 벡터공간 V 에서 F 로의 선형사상을 선형 범함수라 하고, 그 전체 L(V, F) 를 쌍대공간 V^∨ 라 한다. 기저 b_1, …, b_n 의 k번째 좌표를 주는 범함수 b_k^∨ 들은 V^∨ 의 기저(쌍대기저)이고 b_k^∨(b_j) 는 j = k 일 때만 1 이다. 그래서 유한차원이면 dim V^∨ = dim V 이고, 영이 아닌 벡터에는 값이 1 인 범함수가 있으며, v 를 'v 에서 값 매기기'로 보내는 사상 η_V : V → V^∨∨ 는 기저를 고르지 않고 정한 동형사상이다."
requires: [set, function, function-composition, finite-set, cartesian-product, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, function-space-on-a-finite-set]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "8장 Dual spaces and tensors, 8장 첫머리(p.217); 1절 Dual spaces, 1.1 Linear functionals and the dual space, Definition 1.1, Definition 1.2 와 그 각주 1(p.217–218); 1.1.2 A uniqueness theorem, Lemma 1.3(p.219); 1.2 Second dual(p.219–220); 1.3 Dual, a.k.a. biorthogonal bases, (1.2), Definition 1.4, 1.3.1 의 (1.3)(p.220–222); 1.4 Examples of dual systems 의 첫 문단(p.222); Exercises 1.1(p.224); 1장 3.3 Linear transformations and generating sets(p.15)"
    checked: original
    note: "출처는 8장의 모든 벡터공간을 유한차원으로 두고(p.217), 선형 범함수(Definition 1.1)를 V 에서 F 로의 선형사상으로, 쌍대공간(Definition 1.2)을 그 전체 L(V, F) 로 정의한다. 이 항목의 정의와 같다. 출처의 기호는 V′(또는 V*)와 b′_k 이고 이 사이트는 V^∨ 와 b_k^∨ 로 쓴다(* 는 이 사이트에서 수반사상과 켤레전치에 쓰인다). 출처는 쌍대기저를 b′_k(b_j) = δ_{k,j} 인 범함수로 정하면서 '선형사상은 기저 위의 작용으로 정해진다'고 적고, p.221 에서 b′_k(v) 가 v 의 k번째 좌표임을 계산한다. 이 항목은 거꾸로 b_k^∨ 를 k번째 좌표를 주는 함수로 정의하고 (2)의 (i)과 (iv)로 출처의 정의와 같음을 보인다. 출처는 이 말을 'Recall' 로 끌어 쓰고, 1장 3.3절(p.15)은 같은 말의 유일성 쪽을 적으면서 증명을 연습으로 남긴다('The proof of this statement is trivial and left as an exercise'). 이 항목의 (1)은 존재와 유일성을 함께 증명한다. (2)의 (ii)의 생성과 일차독립의 증명은 출처 p.220–221 의 계산과 같은 길이고, (2)의 (iii)은 출처의 (1.3)이다. (4)는 출처의 Lemma 1.3 에 '값이 1 인 범함수가 있다'는 꼴을 더한 것이고, 증명(좌표가 0 이 아닌 자리의 좌표 범함수를 쓴다)은 출처의 증명과 같은 길이다. (5)의 이중 쌍대 사상은 출처 1.2 의 T, Tv = L_v, L_v(f) = f(v) 와 같다. 출처는 그것이 선형사상임을 'It is easy to check' 라고만 하고, 단사임을 Lemma 1.3 으로, 동형임을 dim V″ = dim V′ = dim V 로 보인다. 이 항목의 증명도 같은 길이다. 이 사이트는 기호 η_V 를 쓰고 V 와 V^∨∨ 를 같은 것으로 보지 않는다. (5)의 (iii)은 출처 Definition 1.4 뒤의 'b_1, …, b_n 은 쌍대기저 b′_1, …, b′_n 의 쌍대이다'를 η_V 를 거쳐 적은 것이다. (6)은 출처 1.4 의 첫 예(ℝⁿ 의 표준기저의 쌍대기저는 행벡터 e_kᵀ)와 p.218 의 '선형 범함수는 1 × n 행렬로 주어진다'를 F^n 에서 적은 것이다. 예시 '유리수 세 개의 일차식'은 이 p.218 의 서술을 ℚ³ 에서 본 것과 같은 대상이다. 예 'b_1 이 같아도 b_1^∨ 는 다를 수 있다'는 출처의 Exercises 1.1 b)(벡터의 열에 쌍대 체계가 하나로 정해지지 않을 수 있다)와 닿아 있는 발상이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "7장 Constructing New Representations, 7.3 Adjoint Representation, 첫 문단과 Exercise 7.2(p.31–32)"
    checked: original
    note: "출처는 V* = Hom_k(V, k) 를 값마다의 연산으로 벡터공간으로 만들어 쌍대공간이라 하고, Exercise 7.2 (1)에서 e*_i(e_j) = δ_{ij} 인 e*_i 가 기저이며 차원이 V 와 같음을, (2)에서 V 가 V** 와 기저 없이 정한 사상으로 동형임을 보이라고 한다. 이름 'dual basis' 는 출처의 이 연습문제에 있다. 이 항목의 (2), (3), (5)가 그 내용이다."
  - ref: judson-abstract-algebra
    loc: "20.5절 Exercises, 연습문제 18 (b)–(d)(p.258–259)"
    checked: original
    note: "출처 연습문제 18 (b)는 쌍대공간 V* = Hom(V, F) 를 정의하고, 기저 v_1, …, v_n 에 대해 v = α_1v_1 + ⋯ + α_nv_n 의 값이 α_i 인 범함수 ϕ_i 가 V* 의 기저임을 보이라고 하며 이것을 쌍대기저라 부른다. 이 항목의 b_k^∨ 의 정의(좌표를 주는 함수)는 출처의 ϕ_i 와 같다. (c)는 ℝ² 의 기저 (3, 1), (2, −2) 의 쌍대기저를 구하라는 문제이고, 예 'b_1 이 같아도 b_1^∨ 는 다를 수 있다'는 ℝ² 의 기저의 쌍대기저를 계산하는 같은 발상이다. 확인 질문 'ℚ²의 기저 b_1 = (1, 1), b_2 = (1, −1)의 쌍대기저는?' 도 (c)와 같은 종류의 계산이다. (d)는 v 에서 λ_v 로 가는 사상이 V 에서 V** 로의 동형사상임을 보이라는 문제이고 이 항목의 (5)이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음. 대각합 진술 (6)(7)과 차원 진술을 보완"
updated: 2026-12-20
---

:::statement
$F$는 [[field|체]]이고 $V$, $W$는 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 영벡터, 벡터의 열과 스칼라의 열, 합의 기호 $\sum$, 그리고 $F$ 자신을 $F$ 위의 벡터공간으로 보는 것은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이다(그 항목의 (3)의 (iv)). 생성, 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], 선형사상과 핵과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 선형사상의 공간 $L(V, W)$와 그 연산, 영사상 $o$, 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

**쌍대공간.** $V$에서 $F$로의 $F$-선형사상을 $V$ 위의 **선형 범함수**(linear functional)라 한다. 그 전체의 집합 $L(V, F)$를 $V$의 **쌍대공간**(dual space)이라 하고 $V^\vee$로 쓴다. 곧 $f, g \in V^\vee$와 $\alpha \in F$에 대하여 $f + g$와 $\alpha f$는 모든 $v \in V$에서
$$
\begin{aligned}
(f + g)(v) &= f(v) + g(v), \\
(\alpha f)(v) &= \alpha f(v)
\end{aligned}
$$
인 범함수이고, $V^\vee$는 이 연산으로 $F$ 위의 벡터공간이며 영벡터는 영사상 $o$이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)). $V^\vee$의 쌍대공간 $(V^\vee)^\vee$를 $V^{\vee\vee}$로 쓴다.

**쌍대기저.** $n \ge 0$이고 $\mathcal{B} = b_1, \dots, b_n$이 $V$의 기저라 하자. $k \in \{1, \dots, n\}$마다, $v \in V$에서의 값이 $\mathcal{B}$에 관한 $v$의 좌표의 $k$번째 항인 함수 $V \to F$를 $b_k^\vee$로 쓴다. 곧 $v = \sum_{j=1}^{n} \alpha_j b_j$이면 $b_k^\vee(v) = \alpha_k$이다. 길이 $n$인 열 $b_1^\vee, \dots, b_n^\vee$를 $\mathcal{B}^\vee$로 쓰고 $\mathcal{B}$의 **쌍대기저**(dual basis)라 한다(아래 (2)가 이것이 $V^\vee$의 기저임을 보인다). $b_k^\vee$는 $b_k$ 하나가 아니라 기저 $\mathcal{B}$ 전체로 정해진다.

**이중 쌍대 사상.** $v \in V$마다, $f \in V^\vee$에서의 값이 $f(v)$인 함수 $V^\vee \to F$를 $\eta_V(v)$로 쓴다. 곧 $\eta_V(v)(f) = f(v)$이다. 아래 (5)에 의해 $\eta_V(v) \in V^{\vee\vee}$이고, $v$에서의 값이 $\eta_V(v)$인 함수 $\eta_V : V \to V^{\vee\vee}$를 $V$의 **이중 쌍대 사상**이라 한다.

다음이 성립한다. 아래에서 $\mathcal{B} = b_1, \dots, b_n$은 $V$의 기저이다.

1. (기저 위의 값으로 정하기) $w_1, \dots, w_n$이 $W$의 벡터의 열이면, 모든 $k \in \{1, \dots, n\}$에서 $Tb_k = w_k$인 $F$-선형사상 $T : V \to W$가 정확히 하나 있다. 그것은 $\mathcal{B}$에 관한 좌표가 $\alpha_1, \dots, \alpha_n$인 $v$에서 값이 $\sum_{k=1}^{n} \alpha_k w_k$인 사상이다. 또 $v_1, \dots, v_m$이 $V$를 생성하는 열이고 두 선형사상 $S, T : V \to W$가 모든 $j \in \{1, \dots, m\}$에서 $Sv_j = Tv_j$이면 $S = T$이다. 끝으로 $W$가 유한차원이면 $L(V, W)$도 유한차원이고 $\dim_F L(V, W) = \dim_F V \cdot \dim_F W$이다.
2. (쌍대기저)
   - (i) 모든 $k$에서 $b_k^\vee \in V^\vee$이고, 모든 $j, k \in \{1, \dots, n\}$에서 $b_k^\vee(b_j)$는 $j = k$이면 $1$, $j \ne k$이면 $0$이다.
   - (ii) $\mathcal{B}^\vee$는 $V^\vee$의 기저이다. $f \in V^\vee$이면
     $$
     f = \sum_{k=1}^{n} f(b_k)\, b_k^\vee
     $$
     이고, 곧 $\mathcal{B}^\vee$에 관한 $f$의 좌표는 $f(b_1), \dots, f(b_n)$이다.
   - (iii) 모든 $v \in V$에서 $v = \sum_{k=1}^{n} b_k^\vee(v)\, b_k$이다.
   - (iv) $f_1, \dots, f_n \in V^\vee$가 모든 $j, k$에서 "$f_k(b_j)$는 $j = k$이면 $1$, 아니면 $0$"을 만족하면 모든 $k$에서 $f_k = b_k^\vee$이다.
3. (차원) $V$가 유한차원이면 $V^\vee$도 유한차원이고 $\dim_F V^\vee = \dim_F V$이다. 특히 $V = \{0_V\}$이면 $V^\vee = \{o\}$이다.
4. (범함수로 벡터를 가르기) $V$가 유한차원이고 $v \in V$, $v \ne 0_V$이면 $f(v) = 1$인 $f \in V^\vee$가 있다. 따라서 $V$가 유한차원일 때, 모든 $f \in V^\vee$에서 $f(v) = 0$이면 $v = 0_V$이고, 모든 $f \in V^\vee$에서 $f(u) = f(v)$이면 $u = v$이다.
5. (이중 쌍대 사상)
   - (i) 모든 $v \in V$에서 $\eta_V(v) \in V^{\vee\vee}$이고, $\eta_V : V \to V^{\vee\vee}$는 $F$-선형사상이다.
   - (ii) $V$가 유한차원이면 $\eta_V$는 동형사상이다.
   - (iii) $\mathcal{B}^\vee$의 쌍대기저의 $k$번째 항은 $\eta_V(b_k)$이다. 곧 $(\mathcal{B}^\vee)^\vee$는 $\eta_V(b_1), \dots, \eta_V(b_n)$이다.
6. ($F^n$의 경우) $n$이 자연수이고 $e_1, \dots, e_n$이 $F^n$의 표준기저([[basis-over-a-field|체 위의 기저와 좌표]]의 (4))이면, 모든 $x = (x_1, \dots, x_n) \in F^n$에서 $e_k^\vee(x) = x_k$이고, 모든 $f \in (F^n)^\vee$에서 $f(x) = \sum_{k=1}^{n} f(e_k)\, x_k$이다.
:::

:::english
Let $F$ be a field and let $V$, $W$ be vector spaces over $F$; $F$ itself is regarded as a vector space over $F$.

**Dual space.** An $F$-linear map from $V$ to $F$ is called a **linear functional** on $V$. The set $L(V, F)$ of all of them is called the **dual space** of $V$ and is written $V^\vee$. Thus for $f, g \in V^\vee$ and $\alpha \in F$, $f + g$ and $\alpha f$ are the functionals with
$$
\begin{aligned}
(f + g)(v) &= f(v) + g(v), \\
(\alpha f)(v) &= \alpha f(v)
\end{aligned}
$$
for all $v \in V$; with these operations $V^\vee$ is a vector space over $F$ whose zero vector is the zero map $o$. The dual space of $V^\vee$ is written $V^{\vee\vee}$.

**Dual basis.** Let $n \ge 0$ and let $\mathcal{B} = b_1, \dots, b_n$ be a basis of $V$. For each $k \in \{1, \dots, n\}$, let $b_k^\vee$ be the function $V \to F$ whose value at $v$ is the $k$th term of the coordinates of $v$ with respect to $\mathcal{B}$; that is, if $v = \sum_{j=1}^{n} \alpha_j b_j$ then $b_k^\vee(v) = \alpha_k$. The sequence $b_1^\vee, \dots, b_n^\vee$ of length $n$ is written $\mathcal{B}^\vee$ and called the **dual basis** of $\mathcal{B}$ ((2) below shows that it is a basis of $V^\vee$). The functional $b_k^\vee$ is determined by the whole basis $\mathcal{B}$, not by $b_k$ alone.

**Double dual map.** For each $v \in V$, let $\eta_V(v)$ be the function $V^\vee \to F$ whose value at $f \in V^\vee$ is $f(v)$; that is, $\eta_V(v)(f) = f(v)$. By (5) below, $\eta_V(v) \in V^{\vee\vee}$, and the function $\eta_V : V \to V^{\vee\vee}$ whose value at $v$ is $\eta_V(v)$ is called the **double dual map** of $V$.

The following hold, where $\mathcal{B} = b_1, \dots, b_n$ is a basis of $V$.

1. (Defining a map by its values on a basis) If $w_1, \dots, w_n$ is a sequence of vectors of $W$, there is exactly one $F$-linear map $T : V \to W$ with $Tb_k = w_k$ for all $k \in \{1, \dots, n\}$; it is the map whose value at the vector $v$ with coordinates $\alpha_1, \dots, \alpha_n$ with respect to $\mathcal{B}$ is $\sum_{k=1}^{n} \alpha_k w_k$. Moreover, if $v_1, \dots, v_m$ is a sequence spanning $V$ and two linear maps $S, T : V \to W$ satisfy $Sv_j = Tv_j$ for all $j \in \{1, \dots, m\}$, then $S = T$. Finally, if $W$ is finite-dimensional, then $L(V, W)$ is finite-dimensional and $\dim_F L(V, W) = \dim_F V \cdot \dim_F W$.
2. (Dual basis)
   - (i) $b_k^\vee \in V^\vee$ for all $k$, and for all $j, k \in \{1, \dots, n\}$, $b_k^\vee(b_j)$ is $1$ if $j = k$ and $0$ if $j \ne k$.
   - (ii) $\mathcal{B}^\vee$ is a basis of $V^\vee$. If $f \in V^\vee$, then
     $$
     f = \sum_{k=1}^{n} f(b_k)\, b_k^\vee,
     $$
     that is, the coordinates of $f$ with respect to $\mathcal{B}^\vee$ are $f(b_1), \dots, f(b_n)$.
   - (iii) $v = \sum_{k=1}^{n} b_k^\vee(v)\, b_k$ for all $v \in V$.
   - (iv) If $f_1, \dots, f_n \in V^\vee$ satisfy, for all $j, k$, "$f_k(b_j)$ is $1$ if $j = k$ and $0$ otherwise", then $f_k = b_k^\vee$ for all $k$.
3. (Dimension) If $V$ is finite-dimensional, then so is $V^\vee$, and $\dim_F V^\vee = \dim_F V$. In particular, if $V = \{0_V\}$ then $V^\vee = \{o\}$.
4. (Separating vectors by functionals) If $V$ is finite-dimensional and $v \in V$, $v \ne 0_V$, then there is $f \in V^\vee$ with $f(v) = 1$. Consequently, when $V$ is finite-dimensional, if $f(v) = 0$ for all $f \in V^\vee$ then $v = 0_V$, and if $f(u) = f(v)$ for all $f \in V^\vee$ then $u = v$.
5. (Double dual map)
   - (i) $\eta_V(v) \in V^{\vee\vee}$ for all $v \in V$, and $\eta_V : V \to V^{\vee\vee}$ is $F$-linear.
   - (ii) If $V$ is finite-dimensional, then $\eta_V$ is an isomorphism.
   - (iii) The $k$th term of the dual basis of $\mathcal{B}^\vee$ is $\eta_V(b_k)$; that is, $(\mathcal{B}^\vee)^\vee$ is $\eta_V(b_1), \dots, \eta_V(b_n)$.
6. (The case $F^n$) If $n$ is a natural number and $e_1, \dots, e_n$ is the standard basis of $F^n$, then $e_k^\vee(x) = x_k$ for all $x = (x_1, \dots, x_n) \in F^n$, and $f(x) = \sum_{k=1}^{n} f(e_k)\, x_k$ for all $f \in (F^n)^\vee$.
:::

## 직관

선형 범함수는 벡터를 받아 수 하나를 내놓는 선형인 "측정"입니다. 평면의 벡터에서 첫째 성분을 읽는 것, 둘째 성분의 두 배에서 첫째 성분을 빼는 것이 그런 측정입니다. 측정끼리는 더하고 수배할 수 있으므로 측정 전체가 다시 벡터공간을 이루고, 이것이 쌍대공간 $V^\vee$입니다.

기저 $\mathcal{B}$가 있으면 가장 기본적인 측정은 "$k$번째 좌표를 읽기"입니다. 이것이 $b_k^\vee$입니다. 아무 측정 $f$는 기저 벡터에서의 값 $f(b_k)$만 알면 정해지고(선형이므로), 그 값을 계수로 좌표 읽기들을 더한 것과 같습니다((2)의 (ii)). 그래서 좌표 읽기 $n$개가 $V^\vee$의 기저가 되고 $V^\vee$도 $n$차원입니다. 좌표를 읽는 방법은 기저 전체에 달려 있다는 점을 놓치지 말아야 합니다. 첫째 기저 벡터가 같아도 둘째 기저 벡터를 바꾸면 "첫째 좌표"가 달라집니다(아래 예).

영이 아닌 벡터는 어떤 측정으로든 알아볼 수 있습니다((4)). 그 벡터의 좌표 가운데 $0$이 아닌 것이 있으므로 그 좌표를 읽고 그 값으로 나누면 됩니다.

$V^\vee$의 쌍대 $V^{\vee\vee}$는 "측정들에 대한 측정"입니다. 벡터 $v$ 하나를 고정하면 "각 측정 $f$를 $v$에 대어 본 값 $f(v)$"가 그런 측정이고, 이것이 $\eta_V(v)$입니다. 이 대응은 기저를 쓰지 않고 정해지며, 유한차원이면 $V$와 $V^{\vee\vee}$ 사이의 동형사상입니다((5)). 이 사이트는 $V$와 $V^{\vee\vee}$를 같은 것으로 보지 않고, 필요한 곳에서 $\eta_V$로 옮깁니다.

## 증명

:::proof
**값 매기기는 선형이다.** 먼저 쓰이는 사실 하나를 보인다. $v \in V$를 고정하면, 쌍대공간의 연산의 정의에 의해 모든 $f, g \in V^\vee$와 $\alpha \in F$에서 $(f + g)(v) = f(v) + g(v)$, $(\alpha f)(v) = \alpha f(v)$이다. 곧 $\eta_V(v) : V^\vee \to F$는 $F$-선형사상이고 $\eta_V(v) \in V^{\vee\vee}$이다. 따라서 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $V^\vee$의 열 $h_1, \dots, h_n$과 스칼라의 열 $\gamma_1, \dots, \gamma_n$에 대하여
$$
\Bigl(\sum_{k=1}^{n} \gamma_k h_k\Bigr)(v) = \sum_{k=1}^{n} \gamma_k\, h_k(v)
$$
이다. 이것을 아래에서 (★)로 쓴다.

**기저 벡터의 좌표.** $k \in \{1, \dots, n\}$을 고정하고, $j = k$이면 $1$이고 $j \ne k$이면 $0$인 스칼라의 열 $c_1, \dots, c_n$을 잡자. [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)에 의해 $\sum_{j=1}^{n} c_j b_j = 1 b_k = b_k$이다. 좌표는 하나뿐이므로([[basis-over-a-field|체 위의 기저와 좌표]]의 정의) $b_k$의 좌표는 이 열 $c$이다.

**(1)** $v \in V$의 좌표를 $\alpha_1, \dots, \alpha_n$이라 하고 $T(v) = \sum_{k=1}^{n} \alpha_k w_k$로 정한다(좌표가 하나뿐이므로 함수이다). $u$, $v$의 좌표가 각각 $\beta$, $\alpha$이고 $\gamma \in F$이면, [[basis-over-a-field|체 위의 기저와 좌표]]의 (3)에 의해 $u + v$의 좌표는 $\beta_k + \alpha_k$, $\gamma v$의 좌표는 $\gamma\alpha_k$이다. 그래서 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (iii), (iv)에 의해
$$
\begin{aligned}
T(u + v) &= \sum_{k=1}^{n} (\beta_k + \alpha_k) w_k \\
&= T(u) + T(v), \\
T(\gamma v) &= \sum_{k=1}^{n} (\gamma\alpha_k) w_k = \gamma\, T(v)
\end{aligned}
$$
이므로 $T$는 선형사상이다. 앞 문단에 의해 $b_k$의 좌표는 $c$이므로 같은 항목의 (4)의 (v)에 의해 $Tb_k = \sum_{j=1}^{n} c_j w_j = 1 w_k = w_k$이다. 거꾸로 $S : V \to W$가 선형사상이고 모든 $k$에서 $Sb_k = w_k$이면, 좌표가 $\alpha$인 $v$에서 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해
$$
\begin{aligned}
Sv &= S\Bigl(\sum_{k=1}^{n} \alpha_k b_k\Bigr) \\
&= \sum_{k=1}^{n} \alpha_k\, Sb_k = T(v)
\end{aligned}
$$
이므로 $S = T$이다. 마지막 주장: $v \in V$이면 생성의 정의에 의해 $v = \sum_{j=1}^{m} \beta_j v_j$인 스칼라의 열 $\beta$가 있고, 같은 (1)에 의해 $Sv = \sum_{j=1}^{m} \beta_j Sv_j = \sum_{j=1}^{m} \beta_j Tv_j = Tv$이다. ($n = 0$이나 $m = 0$이면 합은 빈 합이고 같은 논증이 그대로 성립한다.)

**(2)의 (i)** $u$, $v$의 좌표가 $\beta$, $\alpha$이고 $\gamma \in F$이면 [[basis-over-a-field|체 위의 기저와 좌표]]의 (3)에 의해 $b_k^\vee(u + v) = \beta_k + \alpha_k = b_k^\vee(u) + b_k^\vee(v)$이고 $b_k^\vee(\gamma v) = \gamma\alpha_k = \gamma\, b_k^\vee(v)$이다. 그래서 $b_k^\vee$는 $V$에서 $F$로의 선형사상, 곧 $V^\vee$의 원소이다. $b_j$의 좌표는 위의 $c$를 $j$에 대해 만든 열이므로 $b_k^\vee(b_j)$는 그 $k$번째 항, 곧 $j = k$이면 $1$, $j \ne k$이면 $0$이다. 따라서 스칼라의 열 $\beta_1, \dots, \beta_n$과 $j \in \{1, \dots, n\}$에 대하여
$$
\sum_{k=1}^{n} \beta_k\, b_k^\vee(b_j) = \beta_j
$$
이다. ($F$를 $F$ 위의 벡터공간으로 보고, $F$의 곱이 가환이므로 각 항을 $b_k^\vee(b_j)\,\beta_k$로 써서 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)를 쓴다.) 이것을 (★★)로 쓴다.

**(2)의 (ii)** $f \in V^\vee$에 대해 $g = \sum_{k=1}^{n} f(b_k)\, b_k^\vee \in V^\vee$로 두자. (★)와 (★★)에 의해 모든 $j$에서
$$
g(b_j) = \sum_{k=1}^{n} f(b_k)\, b_k^\vee(b_j) = f(b_j)
$$
이다. 그래서 (1)의 유일성(선형사상 $f, g : V \to F$에 적용)에 의해 $g = f$이다. 따라서 $\mathcal{B}^\vee$는 $V^\vee$를 생성한다. 일차독립: 스칼라의 열 $\gamma$에 대해 $\sum_{k=1}^{n} \gamma_k b_k^\vee = o$이면, 각 $j$에서 (★)와 (★★)에 의해 $0 = o(b_j) = \sum_{k=1}^{n} \gamma_k\, b_k^\vee(b_j) = \gamma_j$이다. 따라서 $\mathcal{B}^\vee$는 기저이고, $f = \sum_{k=1}^{n} f(b_k) b_k^\vee$이므로 좌표의 유일성에 의해 $f$의 좌표는 $f(b_1), \dots, f(b_n)$이다.

**(2)의 (iii)** $v$의 좌표를 $\alpha$라 하면 정의에 의해 $\alpha_k = b_k^\vee(v)$이고 $v = \sum_{k=1}^{n} \alpha_k b_k$이다.

**(2)의 (iv)** $f_k$와 $b_k^\vee$는 둘 다 $V$에서 $F$로의 선형사상이고 (i)에 의해 모든 $b_j$에서 값이 같다. (1)의 유일성에 의해 $f_k = b_k^\vee$이다.

**(1)의 차원** $\mathcal{B}$가 길이 $n$인 기저이므로 $\dim_F V = n$이다([[dimension-over-a-field|체 위의 차원]]의 (4)). $q = \dim_F W$라 하고, 같은 (4)에 의해 길이 $q$인 $W$의 기저 $\mathcal{C} = c_1, \dots, c_q$를 하나 두고 $c_j^\vee$는 그 쌍대기저의 항이다. $X = \{1, \dots, q\} \times \{1, \dots, n\}$으로 두고, $T \in L(V, W)$에서의 값이 "$(j, k) \in X$에서의 값이 $c_j^\vee(Tb_k)$인 함수"인 사상 $\Psi : L(V, W) \to F^X$를 생각한다([[function-space-on-a-finite-set|유한집합 위의 함수 공간]]). $c_j^\vee$가 선형이고 $L(V, W)$의 연산이 값마다이므로 $c_j^\vee((S + T)b_k) = c_j^\vee(Sb_k) + c_j^\vee(Tb_k)$, $c_j^\vee((\alpha T)b_k) = \alpha\, c_j^\vee(Tb_k)$이고, 그래서 $\Psi$는 선형사상이다. *단사*: $\Psi(S) = \Psi(T)$이면 (2)의 (iii)을 $W$와 $\mathcal{C}$에 써서 모든 $k$에서 $Sb_k = \sum_{j=1}^{q} c_j^\vee(Sb_k)\, c_j = Tb_k$이고, 앞에서 보인 유일성에 의해 $S = T$이다. *전사*: $a \in F^X$이면 $w_k = \sum_{j=1}^{q} a(j, k)\, c_j$로 두고 앞에서 보인 대로 $Tb_k = w_k$인 $T$를 잡는다. $w_k$의 $\mathcal{C}$에 관한 좌표는 $a(1, k), \dots, a(q, k)$이므로 $c_j^\vee(Tb_k) = a(j, k)$, 곧 $\Psi(T) = a$이다. 따라서 $\Psi$는 동형사상이다. [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (9)에 의해 $|X| = qn$이고, [[function-space-on-a-finite-set|유한집합 위의 함수 공간]]의 (4)에 의해 $F^X$는 유한차원이고 차원이 $qn$이다. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (4)를 동형사상 $\Psi^{-1} : F^X \to L(V, W)$에 쓰면 $L(V, W)$도 유한차원이고 $\dim_F L(V, W) = qn = \dim_F V \cdot \dim_F W$이다.

**(3)** $\dim_F V = n$이면 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 길이 $n$인 기저 $\mathcal{B}$가 있고, (2)의 (ii)에 의해 $\mathcal{B}^\vee$는 길이 $n$인 $V^\vee$의 기저이다. 같은 (4)에 의해 $V^\vee$는 유한차원이고 $\dim_F V^\vee = n$이다. $V = \{0_V\}$이면 같은 항목의 (6)에 의해 $\dim_F V = 0$이므로 $\dim_F V^\vee = 0$이고, 다시 (6)에 의해 $V^\vee$는 영벡터 $o$ 하나만을 원소로 갖는다.

**(4)** $V$의 기저 $\mathcal{B} = b_1, \dots, b_n$을 잡고([[dimension-over-a-field|체 위의 차원]]의 (4)) $v$의 좌표를 $\alpha$라 하자. 모든 $k$에서 $\alpha_k = 0$이면 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)에 의해 $v = 0_V$이므로, $v \ne 0_V$이면 $\alpha_k \ne 0$인 $k$가 있다. 그런 $k$에 대해 $f = \alpha_k^{-1} b_k^\vee$로 두면 (2)의 (i)에 의해 $f \in V^\vee$이고 $f(v) = \alpha_k^{-1}\alpha_k = 1$이다. 첫째 따름 주장은 이것의 대우이다(값이 $1$인 범함수가 있으면 모든 범함수의 값이 $0$일 수 없다). 둘째: 모든 $f$에서 $f(u) = f(v)$이면 $f(u - v) = f(u) - f(v) = 0$([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1))이므로 첫째에 의해 $u - v = 0_V$, 곧 $u = v$이다.

**(5)의 (i)** $\eta_V(v) \in V^{\vee\vee}$는 맨 앞 문단에서 보였다. $u, v \in V$, $\gamma \in F$이면 모든 $f \in V^\vee$에서 $f$의 선형성과 $V^{\vee\vee}$의 연산의 정의에 의해
$$
\begin{aligned}
&\eta_V(u + v)(f) = f(u) + f(v) \\
&\quad = \bigl(\eta_V(u) + \eta_V(v)\bigr)(f), \\
&\eta_V(\gamma v)(f) = \gamma f(v) \\
&\quad = \bigl(\gamma\,\eta_V(v)\bigr)(f)
\end{aligned}
$$
이다. 함수의 같음에 의해 $\eta_V(u + v) = \eta_V(u) + \eta_V(v)$, $\eta_V(\gamma v) = \gamma\,\eta_V(v)$이다.

**(5)의 (ii)** $\eta_V(v) = o$이면 모든 $f \in V^\vee$에서 $f(v) = 0$이므로 (4)에 의해 $v = 0_V$이다. 곧 $\operatorname{Ker} \eta_V = \{0_V\}$이고 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $\eta_V$는 단사이다. (3)을 $V$와 $V^\vee$에 두 번 쓰면 $V^{\vee\vee}$는 유한차원이고 $\dim_F V^{\vee\vee} = \dim_F V^\vee = \dim_F V$이다. 같은 항목의 (6)에 의해 단사인 $\eta_V$는 동형사상이다.

**(5)의 (iii)** (2)의 (ii)에 의해 $\mathcal{B}^\vee$는 $V^\vee$의 기저이다. 모든 $j, k$에서 $\eta_V(b_k)(b_j^\vee) = b_j^\vee(b_k)$이고, 이것은 (2)의 (i)에 의해 $j = k$이면 $1$, 아니면 $0$이다. 벡터공간 $V^\vee$와 그 기저 $\mathcal{B}^\vee$에 (2)의 (iv)를 쓰면 $\mathcal{B}^\vee$의 쌍대기저의 $k$번째 항은 $\eta_V(b_k)$이다.

**(6)** [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)에 의해 $x$의 표준기저에 관한 좌표는 $x_1, \dots, x_n$이므로 $e_k^\vee(x) = x_k$이다. $f \in (F^n)^\vee$이면 (2)의 (ii)에 의해 $f = \sum_{k=1}^{n} f(e_k)\, e_k^\vee$이고, (★)에 의해 $f(x) = \sum_{k=1}^{n} f(e_k)\, e_k^\vee(x) = \sum_{k=1}^{n} f(e_k)\, x_k$이다.
:::

## 예시와 반례

:::example[유리수 세 개의 일차식]
$F = \mathbb{Q}$, $V = \mathbb{Q}^3$에서 $f = 2e_1^\vee - e_3^\vee$로 두면 $f \in V^\vee$이고, (6)에 의해 모든 $x$에서 $f(x) = 2x_1 - x_3$이다. 곧 $f(e_1) = 2$, $f(e_2) = 0$, $f(e_3) = -1$이고, (2)의 (ii)가 말하는 표현 $f = f(e_1)e_1^\vee + f(e_2)e_2^\vee + f(e_3)e_3^\vee$와 맞는다. 거꾸로 $(\mathbb{Q}^3)^\vee$의 모든 원소는 이렇게 세 수 $f(e_1)$, $f(e_2)$, $f(e_3)$으로 정해지는 일차식, 곧 $x$에서의 값이 $f(e_1)x_1 + f(e_2)x_2 + f(e_3)x_3$인 함수이다.
:::

:::example[b_1 이 같아도 b_1^∨ 는 다를 수 있다]
$V = \mathbb{Q}^2$에서 표준기저 $\mathcal{E} = e_1, e_2$와 기저 $\mathcal{B} = b_1, b_2$, $b_1 = (1, 0)$, $b_2 = (1, 1)$을 비교하자. $b_1 = e_1$이다. $x = (x_1, x_2) = \alpha_1 b_1 + \alpha_2 b_2 = (\alpha_1 + \alpha_2, \alpha_2)$를 풀면 $\alpha_2 = x_2$, $\alpha_1 = x_1 - x_2$이다. 그래서
$$
\begin{aligned}
b_1^\vee(x) &= x_1 - x_2, \\
b_2^\vee(x) &= x_2
\end{aligned}
$$
이고, $e_1^\vee(x) = x_1$과 달리 $b_1^\vee(e_2) = -1 \ne 0$이다. 쌍대기저의 첫 항은 첫 기저 벡터 하나가 아니라 기저 전체로 정해진다. 검산: $b_1^\vee(b_1) = 1$, $b_1^\vee(b_2) = 0$, $b_2^\vee(b_1) = 0$, $b_2^\vee(b_2) = 1$이다.
:::

:::example[영공간과 1차원 공간 F]
$V = \{0_V\}$이면 빈 열이 기저이고 그 쌍대기저도 빈 열이며, $V^\vee = \{o\}$이다((3)). $V = F$이고 기저가 $1$ 하나이면 $1^\vee(x) = x$, 곧 $1^\vee = i_F$이고 $F^\vee$의 모든 원소는 $f = f(1)\, i_F$, 곧 어떤 $c \in F$에 대하여 $x$에서의 값이 $cx$인 함수이다.
:::

:::counterexample[ℚ² 에서 범함수 하나의 핵]
(4)의 따름 주장은 "모든 $f \in V^\vee$에서 $f(v) = 0$"을 가정한다. $V = \mathbb{Q}^2$이면 범함수 하나로는 부족하다. $f = e_1^\vee$이면 $v = (0, 1) \ne 0$인데 $f(v) = 0$이다. 일반적으로 $\dim_F V \ge 2$이면 $\dim_F F = 1$([[dimension-over-a-field|체 위의 차원]]의 (6))이므로 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (5)에 의해 모든 $f \in V^\vee$의 핵에 영이 아닌 벡터가 있다. 거꾸로 $\dim_F V = 1$이면 영사상이 아닌 범함수 $f$ 하나가 영이 아닌 벡터를 모두 가른다. $v \ne 0_V$이면 길이 $1$인 열 $v$는 일차독립이고([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (iii)) 길이가 차원과 같으므로 기저이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)). 그래서 $f(v) = 0$이면 (1)에 의해 $f = o$가 되어 가정과 어긋난다.
:::

## 확인 질문

:::check[$f \in V^\vee$가 영사상이 아니면 $f : V \to F$는 전사인가?]
그렇다. $f(v) = c \ne 0$인 $v$가 있으므로, 아무 $\alpha \in F$에 대해 $f(\alpha c^{-1} v) = \alpha c^{-1} c = \alpha$이다.
:::

:::check[$V = \{0_V\}$이면 $\eta_V$는 무엇이고 동형사상인가?]
$V^\vee = \{o\}$이므로 $V^{\vee\vee}$도 원소가 영사상 하나뿐이다((3)을 두 번). $\eta_V(0_V)$는 그 영사상이고, 원소가 하나씩인 두 집합 사이의 함수이므로 전단사, 곧 동형사상이다. 이것은 (5)의 (ii)의 $\dim_F V = 0$인 경우이다.
:::

:::check[$\mathbb{Q}^2$의 기저 $b_1 = (1, 1)$, $b_2 = (1, -1)$의 쌍대기저는?]
$x = \alpha_1(1, 1) + \alpha_2(1, -1)$을 풀면 $\alpha_1 = (x_1 + x_2)/2$, $\alpha_2 = (x_1 - x_2)/2$이다. 그래서 $b_1^\vee(x) = (x_1 + x_2)/2$, $b_2^\vee(x) = (x_1 - x_2)/2$이다. 표수가 $2$인 체 $\mathbb{Z}_2$에서는 $(1, 1)$과 $(1, -1)$이 같은 벡터라 기저가 아니므로 이 계산을 할 수 없다.
:::
