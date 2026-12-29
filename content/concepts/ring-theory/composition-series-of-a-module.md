---
title: 단순 가군과 가군의 조성열
title_en: Simple Modules and Composition Series of Modules
aliases: [단순 가군, 가군의 조성열, 부분가군의 사슬, simple module, composition series of a module, chain of submodules]
kind: definition
field: ring-theory
msc: ["13C13", "13C05"]
level: undergrad
summary: 영가군이 아니면서 부분가군이 영부분가군과 자기 자신뿐인 가군을 단순 가군이라 하고, 이웃한 두 항의 몫이 모두 단순 가군인 부분가군의 사슬을 조성열이라 한다. 단순 가군은 환을 극대 아이디얼로 나눈 것이고, 조성열은 더 촘촘하게 만들 수 없는 사슬이다.
requires: [ring, field, module, module-homomorphism, submodule, quotient-module, ideal, maximal-and-prime-ideals, correspondence-theorem-for-modules, second-and-third-isomorphism-theorems-for-modules, cyclic-module-and-annihilator, modules-vector-spaces-and-abelian-groups, basis-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, simple-group, composition-series]
sources:
  - ref: stacks-project-algebra
    loc: "절 Length, Definition 02LY, algebra.tex:12356–12372; 정의 뒤의 글, algebra.tex:12374–12384; Definition 00J1, algebra.tex:12515–12521; Lemma 00J2, algebra.tex:12523–12550"
    checked: original
    note: "단순 가군의 정의는 출처와 같다. (1)은 Lemma 00J2 의 (1)과 (3)이 같다는 것이다. 출처의 증명은 원소의 소멸 아이디얼을 포함하는 극대 아이디얼을 하나 잡는데, 이 항목은 소멸 아이디얼이 이미 극대임을 바로 보인다. 출처는 길이를 부분가군의 사슬의 길이의 상한으로 정하고, 사슬이 다른 사슬의 세분이라는 말은 정의 뒤의 글에서 설명한다."
  - ref: mathlib4-commutative-algebra
    loc: "isFiniteLength_of_exists_compositionSeries, Mathlib/RingTheory/FiniteLength.lean:55–71; isFiniteLength_iff_exists_compositionSeries, Mathlib/RingTheory/FiniteLength.lean:82–86"
    checked: original
    note: "출처의 조성열은 이웃한 두 부분가군 사이에 다른 부분가군이 없는 열이고, 처음과 끝이 가장 작은 부분가군과 가장 큰 부분가군이라는 조건을 따로 붙인다. (2)의 (나)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 차원을 말하던 설명을 높이의 말로 고치고 반례를 보완. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원 $1$을 갖는 [[ring|가환환]]이고 $M$이 $R$-[[module|가군]]이라 하자. [[submodule|부분가군]]은 제한한 연산으로 $R$-가군으로 보고, 몫가군 $M/N$과 표준 준동형 $\pi_N$은 [[quotient-module|몫가군]]의 것, 동형과 $\cong$은 [[module-homomorphism|가군 준동형]]의 것이다. 극대 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것이다.

**단순 가군.** $M$이 **단순 가군**(simple module)인 것은 정확히 $M \ne \{0_M\}$이고 $M$의 부분가군이 $\{0_M\}$과 $M$뿐일 때이다.

**부분가군의 사슬.** $n$이 $0$ 이상인 정수라 하자. $M$의 부분가군의 열 $M_0, M_1, \dots, M_n$이 $M_0 = \{0_M\}$, $M_n = M$이고, $1 \le i \le n$인 모든 $i$에서 $M_{i-1} \subseteq M_i$, $M_{i-1} \ne M_i$를 만족하면, 이 열을 $M$의 길이 $n$인 **부분가군의 사슬**(chain of submodules)이라 한다. 길이는 항의 개수보다 $1$ 작다. 사슬 $L_0, \dots, L_m$이 사슬 $M_0, \dots, M_n$의 **세분**(refinement)인 것은 정확히 모든 $M_i$가 $L_0, \dots, L_m$ 가운데 나올 때이다.

**조성열.** $M$의 부분가군의 사슬 $M_0, \dots, M_n$이 $M$의 **조성열**(composition series)인 것은 정확히 $1 \le i \le n$인 모든 $i$에서 몫가군 $M_i/M_{i-1}$이 단순 가군일 때이다. $M = \{0_M\}$의 사슬은 길이 $0$인 것 하나뿐이고 그것은 조성열이다.

다음이 성립한다.

1. (단순 가군의 모양) $M$이 단순 가군인 것은 정확히 $M \cong R/\mathfrak{m}$인 $R$의 극대 아이디얼 $\mathfrak{m}$이 있을 때이다. 이때 $\mathfrak{m} = \operatorname{Ann}_R(M)$([[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]])이고, $M$의 $0_M$이 아닌 모든 원소 $x$에서 $M = Rx$이다. 단순 가군과 동형인 가군은 단순 가군이다.
2. (판정) $M$의 부분가군의 사슬 $M_0, \dots, M_n$에 대하여 다음은 서로 같다.
   - (가) $M_0, \dots, M_n$은 조성열이다.
   - (나) $1 \le i \le n$인 모든 $i$에서, $M_{i-1} \subseteq N \subseteq M_i$인 $M$의 부분가군 $N$은 $M_{i-1}$과 $M_i$뿐이다.
   - (다) $M_0, \dots, M_n$의 세분은 자기 자신뿐이다.
3. (이어 붙이기와 쪼개기) $N$이 $M$의 부분가군이라 하자.
   - (i) $N_0, \dots, N_k$가 $N$의 부분가군의 사슬이고 $L_0, \dots, L_l$이 $M/N$의 부분가군의 사슬이면, $N_0, \dots, N_k$ 뒤에 $\pi_N^{-1}(L_1), \dots, \pi_N^{-1}(L_l)$을 이어 놓은 열은 $M$의 길이 $k + l$인 부분가군의 사슬이다.
   - (ii) $M_0, \dots, M_n$이 $M$의 부분가군의 사슬이고 $M_k = N$이면, $M_0, \dots, M_k$는 $N$의 부분가군의 사슬이고 $\pi_N(M_k), \dots, \pi_N(M_n)$은 $M/N$의 부분가군의 사슬이다. 이 둘을 (i)처럼 이어 붙이면 처음의 사슬이 된다.
   - (iii) (i)에서 이어 붙인 사슬이 $M$의 조성열인 것은 정확히 두 사슬이 각각 $N$과 $M/N$의 조성열일 때이다.
4. (체) $R = F$가 [[field|체]]라 하자. $M$이 단순 가군인 것은 정확히 $F$ 위의 벡터공간 $M$이 $1$차원일 때이다. $M$이 조성열을 갖는 것은 정확히 $M$이 [[dimension-over-a-field|유한차원]]일 때이고, 이때 $M$의 모든 조성열의 길이는 $\dim_F M$이다.
5. (아벨군) $(G, +)$가 아벨군이고 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 보자. $G$가 단순 가군인 것은 정확히 군 $G$가 [[simple-group|단순군]]일 때이다. $\mathbb{Z}$-가군 $G$의 조성열은 군 $G$의 [[composition-series|조성열]]과 같은 것이다. 따라서 $\mathbb{Z}$-가군 $G$가 조성열을 갖는 것은 정확히 $G$가 유한군일 때이고, $\mathbb{Z}$-가군 $\mathbb{Z}$는 조성열을 갖지 않는다.
:::

:::english
Let $R$ be a commutative ring with identity $1$ and let $M$ be an $R$-module. Submodules are regarded as $R$-modules with the restricted operations; the quotient module $M/N$ and the canonical homomorphism $\pi_N$ are those of quotient modules, and isomorphism and $\cong$ those of module homomorphisms. Maximal ideals are as usual.

**Simple modules.** $M$ is a **simple module** exactly when $M \ne \{0_M\}$ and the only submodules of $M$ are $\{0_M\}$ and $M$.

**Chains of submodules.** Let $n \ge 0$ be an integer. If a sequence $M_0, M_1, \dots, M_n$ of submodules of $M$ satisfies $M_0 = \{0_M\}$, $M_n = M$, and $M_{i-1} \subseteq M_i$, $M_{i-1} \ne M_i$ for all $1 \le i \le n$, it is called a **chain of submodules** of $M$ of length $n$. The length is one less than the number of terms. A chain $L_0, \dots, L_m$ is a **refinement** of a chain $M_0, \dots, M_n$ exactly when every $M_i$ occurs among $L_0, \dots, L_m$.

**Composition series.** A chain of submodules $M_0, \dots, M_n$ of $M$ is a **composition series** of $M$ exactly when the quotient module $M_i/M_{i-1}$ is simple for all $1 \le i \le n$. The module $M = \{0_M\}$ has just one chain, of length $0$, and it is a composition series.

The following hold.

1. (Shape of simple modules) $M$ is simple exactly when $M \cong R/\mathfrak{m}$ for some maximal ideal $\mathfrak{m}$ of $R$. In that case $\mathfrak{m} = \operatorname{Ann}_R(M)$, and $M = Rx$ for every element $x$ of $M$ other than $0_M$. A module isomorphic to a simple module is simple.
2. (Criterion) For a chain of submodules $M_0, \dots, M_n$ of $M$ the following are equivalent.
   - (a) $M_0, \dots, M_n$ is a composition series.
   - (b) For all $1 \le i \le n$, the only submodules $N$ of $M$ with $M_{i-1} \subseteq N \subseteq M_i$ are $M_{i-1}$ and $M_i$.
   - (c) The only refinement of $M_0, \dots, M_n$ is itself.
3. (Joining and splitting) Let $N$ be a submodule of $M$.
   - (i) If $N_0, \dots, N_k$ is a chain of submodules of $N$ and $L_0, \dots, L_l$ is a chain of submodules of $M/N$, then the sequence $N_0, \dots, N_k$ followed by $\pi_N^{-1}(L_1), \dots, \pi_N^{-1}(L_l)$ is a chain of submodules of $M$ of length $k + l$.
   - (ii) If $M_0, \dots, M_n$ is a chain of submodules of $M$ and $M_k = N$, then $M_0, \dots, M_k$ is a chain of submodules of $N$ and $\pi_N(M_k), \dots, \pi_N(M_n)$ is a chain of submodules of $M/N$. Joining these two as in (i) gives back the original chain.
   - (iii) The joined chain in (i) is a composition series of $M$ exactly when the two chains are composition series of $N$ and of $M/N$ respectively.
4. (Fields) Let $R = F$ be a field. $M$ is simple exactly when the vector space $M$ over $F$ is $1$-dimensional. $M$ has a composition series exactly when $M$ is finite-dimensional, and then every composition series of $M$ has length $\dim_F M$.
5. (Abelian groups) Let $(G, +)$ be an abelian group regarded as a $\mathbb{Z}$-module. $G$ is a simple module exactly when the group $G$ is a simple group. Composition series of the $\mathbb{Z}$-module $G$ are the same thing as composition series of the group $G$. Hence the $\mathbb{Z}$-module $G$ has a composition series exactly when $G$ is a finite group, and the $\mathbb{Z}$-module $\mathbb{Z}$ has no composition series.
:::

## 직관

벡터공간의 크기는 기저의 원소의 개수로 잽니다. 가군에는 기저가 없을 수 있으므로 다른 방법이 필요합니다. 기저 $v_1, \dots, v_d$가 있으면 처음 몇 개로 생성한 부분공간이 하나씩 커지는 줄을 만들고, 한 걸음마다 $1$차원이 늘어납니다. 가군에서는 이 줄만 남깁니다. 한 걸음에 더해지는 양이 더 쪼갤 수 없는 가군이면 그 줄이 조성열입니다.

더 쪼갤 수 없는 조각은 (1)에 의해 $R/\mathfrak{m}$ 꼴입니다. 환이 체이면 조각은 한 종류이고, $\mathbb{Z}$이면 소수마다 한 종류입니다.

(2)는 조성열을 두 가지로 읽게 합니다. 조각을 보면 몫이 단순하다는 말이고, 줄 전체를 보면 항을 더 끼워 넣을 수 없다는 말입니다.

:::remark[(1)–(5)의 증명]
**1.** $M$이 단순 가군이라 하자. $x \in M$이고 $x \ne 0_M$이면 $Rx$는 $\{0_M\}$이 아닌 부분가군이므로 $Rx = M$이다. $M \ne \{0_M\}$이므로 이런 $x$가 있다. $\mathfrak{m} = \operatorname{Ann}_R(x)$라 하면 순환 가군과 소멸 아이디얼의 (3)에 의해 $M \cong R/\mathfrak{m}$이다. $R/\mathfrak{m}$은 영가군이 아니므로 $\mathfrak{m} \ne R$이다. [[correspondence-theorem-for-modules|가군의 대응 정리]]의 (6)에 의해 $\mathfrak{m}$을 포함하는 $R$의 [[ideal|아이디얼]]은 $R$-가군 $R/\mathfrak{m}$의 부분가군과 하나씩 짝지어진다. 동형사상은 부분가군을 부분가군으로 보내므로 $R/\mathfrak{m}$의 부분가군은 둘뿐이고, 따라서 $\mathfrak{m}$을 포함하는 아이디얼은 $\mathfrak{m}$과 $R$뿐이다. 곧 $\mathfrak{m}$은 극대 아이디얼이다.

거꾸로 $\mathfrak{m}$이 극대 아이디얼이면 같은 짝짓기에 의해 $R/\mathfrak{m}$의 부분가군은 둘뿐이고 $R/\mathfrak{m} \ne \{0\}$이다. 따라서 $R/\mathfrak{m}$은 단순 가군이고, 그것과 동형인 $M$도 단순 가군이다. $\operatorname{Ann}_R(M) = \operatorname{Ann}_R(R/\mathfrak{m}) = \mathfrak{m}$인 것은 순환 가군과 소멸 아이디얼의 (5)와 (6)의 (iii)에 의한 것이다.

**2.** (가)와 (나)가 같은 것: $R$-가군 $M_i$와 그 부분가군 $M_{i-1}$에 가군의 대응 정리의 (1)을 쓰면, $M_i/M_{i-1}$의 부분가군은 $M_{i-1} \subseteq N \subseteq M_i$인 부분가군 $N$과 하나씩 짝지어진다. $M_{i-1} \ne M_i$이므로 $M_i/M_{i-1}$은 영가군이 아니다. 따라서 $M_i/M_{i-1}$이 단순 가군인 것은 정확히 그런 $N$이 $M_{i-1}$과 $M_i$뿐일 때이다.

(나)이면 (다)인 것: $L_0, \dots, L_m$이 세분이고 $L_j$가 어느 $M_i$와도 같지 않다고 하자. $M_n = M$이므로 $L_j \subseteq M_i$인 $i$가 있고, 그 가운데 가장 작은 것을 $i$라 하자. $L_j \ne \{0_M\} = M_0$이므로 $i \ge 1$이다. $M_{i-1}$도 사슬 $L_0, \dots, L_m$의 항이므로 $L_j$와 $M_{i-1}$ 가운데 하나가 다른 하나를 포함하고, $L_j \not\subseteq M_{i-1}$이므로 $M_{i-1} \subseteq L_j \subseteq M_i$이다. $L_j$는 두 끝과 다르므로 (나)에 어긋난다. 따라서 두 사슬의 항 전체는 같은 집합이고, 둘 다 진하게 커지는 순서로 늘어놓은 것이므로 같은 사슬이다.

(다)이면 (나)인 것: $M_{i-1} \subseteq N \subseteq M_i$이고 $N$이 두 끝과 다르면, $M_{i-1}$과 $M_i$ 사이에 $N$을 끼워 넣은 열은 길이 $n + 1$인 사슬이고 처음 사슬과 다른 세분이다.

**3.** (i) 가군의 대응 정리의 (1)에 의해 $\pi_N^{-1}(L_0) = N$, $\pi_N^{-1}(L_l) = M$이고, $\pi_N^{-1}$은 포함관계를 지키는 단사이다. $N_k = N$이므로 이어 붙인 열은 사슬이고 길이는 $k + l$이다.

(ii) $M_0, \dots, M_k$가 $N$의 사슬인 것은 분명하다. $i \ge k$이면 $N \subseteq M_i$이므로 같은 (1)에 의해 $\pi_N(M_k), \dots, \pi_N(M_n)$은 $\{0\}$에서 $M/N$까지 진하게 커지고, $\pi_N^{-1}(\pi_N(M_i)) = M_i$이다.

(iii) $P_j = \pi_N^{-1}(L_j)$라 하자. 같은 (1)에 의해 $L_j$는 $R$-가군 $P_j/N$이다. $j \ge 1$일 때 $R$-가군 $P_j$에 [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (3)을 쓰면
$$
\begin{aligned}
L_j/L_{j-1} &= (P_j/N)/(P_{j-1}/N) \\
&\cong P_j/P_{j-1}
\end{aligned}
$$
이다. 따라서 이어 붙인 사슬의 몫은 차례로 $N_i/N_{i-1}$($1 \le i \le k$)과, $L_j/L_{j-1}$과 동형인 것($1 \le j \le l$)이다. (1)의 끝 문장에 의해 이것들이 모두 단순 가군인 것은 두 사슬이 모두 조성열인 것과 같다.

**4.** 극대 아이디얼과 소 아이디얼의 (5)에 의해 체 $F$의 극대 아이디얼은 $\{0\}$뿐이므로, (1)에 의해 $M$이 단순 가군인 것은 $M \cong F$인 것, 곧 $M$이 $1$차원인 것이다.

$M$이 유한차원이고 $v_1, \dots, v_d$가 그 [[basis-over-a-field|기저]]라 하자. $M_i = \operatorname{span}_F(v_1, \dots, v_i)$로 두면 $M_i/M_{i-1}$은 $v_i$의 잉여류 하나로 생성되고, 기저가 [[span-and-independence-over-a-field|일차독립]]이므로 $v_i \notin M_{i-1}$이다. 따라서 $M_i/M_{i-1}$은 $1$차원이고 $M_0, \dots, M_d$는 조성열이다.

거꾸로 $M_0, \dots, M_n$이 조성열이라 하자. $1 \le i \le n$인 $i$마다 $M_i$의 원소 $v_i$를 $M_{i-1}$ 밖에서 하나 잡으면, $M_i/M_{i-1}$이 $1$차원이므로 $M_i = M_{i-1} + Fv_i$이다. $i$에 관한 귀납법으로 $M_i = \operatorname{span}_F(v_1, \dots, v_i)$이고, $v_i \notin \operatorname{span}_F(v_1, \dots, v_{i-1})$이므로 $v_1, \dots, v_n$은 일차독립이다. 자명하지 않은 일차관계가 있다면 계수가 $0$이 아닌 가장 큰 번호 $i$에서 $v_i$가 앞의 것들의 일차결합이 되기 때문이다. 따라서 $v_1, \dots, v_n$은 $M$의 기저이고 $n = \dim_F M$이다.

**5.** 부분가군의 (8)에 의해 $\mathbb{Z}$-가군 $G$의 부분가군은 덧셈군 $G$의 부분군이고, $G$가 아벨군이므로 부분군은 모두 정규부분군이다. 따라서 단순 가군이라는 말과 단순군이라는 말이 같다. 몫가군 $M_i/M_{i-1}$의 덧셈군은 몫군이므로, 군 $G$의 부분정규열로서 인자가 모두 단순군인 것은 정확히 $\mathbb{Z}$-가군 $G$의 조성열이다(군의 조성열의 (2)에 의해 되풀이가 없다). 나머지는 군의 조성열의 (6)이다.
:::

## 예시와 반례

:::example[ℤ₁₂ 의 조성열 두 개 견주기]
$\mathbb{Z}$-가군 $\mathbb{Z}_{12}$에서 $m\mathbb{Z}_{12}$로 $[m]$의 배수 전체를 나타냅시다. 다음 두 줄은 모두 길이 $3$인 조성열입니다(이 밖에 $3\mathbb{Z}_{12}$를 지나는 것이 하나 더 있습니다).
$$
\begin{aligned}
\{0\} &\subseteq 6\mathbb{Z}_{12} \subseteq 2\mathbb{Z}_{12} \subseteq \mathbb{Z}_{12}, \\
\{0\} &\subseteq 4\mathbb{Z}_{12} \subseteq 2\mathbb{Z}_{12} \subseteq \mathbb{Z}_{12}
\end{aligned}
$$
항의 원소는 첫 줄에서 $1, 2, 6, 12$개, 둘째 줄에서 $1, 3, 6, 12$개이고, 몫의 원소는 차례로 $2, 3, 2$개와 $3, 2, 2$개입니다. 몫이 나오는 순서는 다르지만 같은 것들이 같은 횟수만큼 나옵니다.
:::

:::example[k[X]/(X³) 의 사슬]
$k$가 체이고 $R = k[X]$, $M = k[X]/(X^3)$이며 $x$가 $X$의 잉여류라 합시다. $\{0\}, x^2M, xM, M$은 조성열입니다. 이웃한 두 항의 몫은 $k$ 위에서 $1$차원이고, $X$를 곱하면 $0$이 되므로 모두 $k[X]/(X)$와 동형입니다. $M$의 부분가군은 이 넷뿐이어서 조성열도 이것 하나입니다.
:::

:::counterexample[1차원이 아닌 단순 가군]
$\mathbb{R}[X]$-가군 $M = \mathbb{R}[X]/(X^2 + 1)$은 $X^2 + 1$이 기약이어서 단순 가군입니다. $\mathbb{R}$ 위의 벡터공간으로 보면 $2$차원이고, $1$과 $X$의 잉여류가 기저입니다. 스칼라를 $\mathbb{R}$로 줄이면 부분가군이 많아져서 더는 단순하지 않습니다. 단순하다는 말은 어느 환 위의 가군인지에 달려 있습니다.
:::

:::counterexample[ℤ 에는 조성열이 없다]
$\mathbb{Z}$의 $\{0\}$이 아닌 부분가군은 $n\mathbb{Z}$($n \ge 1$)이고, 그 안에 $\{0\} \subseteq 2n\mathbb{Z} \subseteq n\mathbb{Z}$처럼 두 끝과 다른 부분가군이 늘 있습니다. 그래서 어떤 사슬에서도 $\{0\}$ 바로 다음 걸음이 단순하지 않습니다. 위쪽 걸음은 $2\mathbb{Z} \subseteq \mathbb{Z}$처럼 단순할 수 있습니다.
:::

## 확인 질문

:::check[체 F 에서 F-가군 F² 의 조성열은 몇 개인가?]
길이는 모두 $2$이고, 가운데 항은 원점을 지나는 직선, 곧 $1$차원 부분공간입니다. 그래서 조성열의 개수는 $1$차원 부분공간의 개수와 같습니다. $F = \mathbb{Z}_2$이면 $3$개이고, $F = \mathbb{R}$이면 무한히 많습니다.
:::

:::check[(2)의 (다)에서 사슬이 되풀이를 허락한다면 무엇이 달라지는가?]
같은 항을 한 번 더 써서 언제나 더 긴 줄을 만들 수 있으므로, 자기 자신밖에 세분이 없는 줄이 없어집니다. 그래서 이 항목의 사슬은 이웃한 항이 다르다는 조건을 정의에 넣습니다.
:::
