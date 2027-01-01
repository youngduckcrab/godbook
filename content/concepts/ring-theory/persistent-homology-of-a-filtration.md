---
title: 단체 복합체의 여과의 지속 호몰로지
title_en: Persistent Homology of a Filtration
aliases: [지속 호몰로지, 단체 복합체의 여과, 호몰로지의 바코드, persistent homology, filtered simplicial complex, homology barcode]
kind: definition
field: ring-theory
msc: ["55N31", "16G20"]
level: undergrad
summary: 단체 복합체가 단체를 더해 가며 점점 커질 때, 체 계수 호몰로지와 포함이 주는 사상은 지속성 가군을 이룬다. 그 바코드는 구멍 하나하나가 언제 생겨 언제 메워지는지를 막대로 나타낸다. 막대의 개수를 순환과 경계의 차원으로 세는 식을 확인하고 작은 예를 계산한다.
requires: [field, quiver, barcode-of-a-persistence-module, abstract-simplicial-complex, subcomplex-and-skeleton, chain-group, cycles-and-boundaries, simplicial-homology, elementary-collapse, basis-extension-over-a-field, rank-nullity-over-a-field]
sources:
  - ref: carlsson-de-silva-zigzag-persistence
    loc: "1.2절, p.2"
    checked: original
    note: "출처는 포함 $S_1 \\to S_2 \\to \\cdots \\to S_n$에 체 계수의 호몰로지를 써서 얻는 열 $V_i = H_k(S_i; F)$를 지속성 가군이라 한다. 출처에서 $S_i$는 단체 복합체의 가족이고 바코드는 반열린구간으로 적혀 있다. 이 항목은 꼭짓점이 정수인 유한 단체 복합체와 양 끝을 포함하는 정수 구간으로 적고, 막대의 수를 순환과 경계의 차원으로 센다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 유한체에서의 전수 검산)와 지휘자의 확인을 거침"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$F$는 [[field|체]]이고 $n$은 자연수, $p$는 정수이다. [[abstract-simplicial-complex|단체 복합체]]와 [[subcomplex-and-skeleton|부분 복합체]]는 그 항목들의 것이다. 사슬군 $C_p(K; F)$는 [[chain-group|사슬군]]의 것, $p$-순환과 $p$-경계의 공간 $Z_p(K; F)$, $B_p(K; F)$는 [[cycles-and-boundaries|순환과 경계]]의 것, $H_p(K; F)$는 [[simplicial-homology|단체 호몰로지]]의 것이다. $L$이 $K$의 부분 복합체일 때 $j_p : C_p(L; F) \to C_p(K; F)$와 포함이 주는 준동형 $J^{L,K}_p : H_p(L; F) \to H_p(K; F)$는 [[elementary-collapse|기본 붕괴와 호몰로지]]의 것이다. 지속성 가군, 바코드, 막대, $r_{i,j}(V)$는 [[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 것이다.

**여과.** 단체 복합체의 열 $K_1, \dots, K_n$이 $K_1 \subseteq K_2 \subseteq \cdots \subseteq K_n$을 만족할 때, 이 열을 길이 $n$인 단체 복합체의 **여과**(filtration)라 한다. $K_i$가 빈 복합체여도 되고 $K_i = K_{i+1}$이어도 된다.

**지속 호몰로지.** $K_1, \dots, K_n$이 여과라 하자. $1 \le i \le n$에서 $V_i = H_p(K_i; F)$이고 $1 \le i \le n - 1$에서 $V_{a_i} = J^{K_i, K_{i+1}}_p$인, 한 방향인 [[quiver|한 줄 퀴버]]의 표현 $V$를 이 여과의 ($F$ 계수) **$p$번째 지속 호몰로지**($p$-th persistent homology)라 한다. 아래 (1)에 의해 이것은 지속성 가군이고, 그 바코드를 여과의 ($F$ 계수) **$p$번째 바코드**라 한다.

다음이 성립한다. $K_1, \dots, K_n$은 여과이고 $V$는 그 $p$번째 지속 호몰로지이며 $1 \le i \le j \le n$이다.

1. (지속성 가군이다) 모든 $H_p(K_i; F)$는 $F$ 위의 유한차원 벡터공간이고 $V_{a_i}$는 $F$-선형사상이다. $V_i$에서 $V_j$로의 합성 사상은 $J^{K_i,K_j}_p$이다.
2. (막대의 뜻) $p$번째 바코드에서 구간 $[i, j]$를 포함하는 막대의 개수는 $r_{i,j}(V) = \operatorname{rank} J^{K_i,K_j}_p$이고
   $$
   \begin{aligned}
   r_{i,j}(V) &= \dim_F Z_p(K_i; F) \\
   &\quad - \dim_F\bigl(j_p(Z_p(K_i; F)) \\
   &\qquad\quad \cap B_p(K_j; F)\bigr)
   \end{aligned}
   $$
   이다. 여기서 $j_p$는 $K_i \subseteq K_j$에 대한 것이다. 특히 $i$를 포함하는 막대의 개수는 $\dim_F H_p(K_i; F)$이다.
3. (막대가 없을 때) $K_n$에 $p$-단체가 없으면, 예컨대 $p < 0$이면, $p$번째 바코드에는 막대가 없다.
:::

:::english
$F$ is a field, $n$ is a natural number and $p$ is an integer. Simplicial complexes and subcomplexes are those of the items with those names. The chain group $C_p(K; F)$ is that of the item on chain groups, the spaces $Z_p(K; F)$ and $B_p(K; F)$ of $p$-cycles and $p$-boundaries are those of the item on cycles and boundaries, and $H_p(K; F)$ is that of the item on simplicial homology. If $L$ is a subcomplex of $K$, then $j_p : C_p(L; F) \to C_p(K; F)$ and the homomorphism $J^{L,K}_p : H_p(L; F) \to H_p(K; F)$ induced by the inclusion are those of the item on elementary collapses. Persistence modules, barcodes, bars and $r_{i,j}(V)$ are those of the item on the barcode of a persistence module.

**Filtrations.** A sequence $K_1, \dots, K_n$ of simplicial complexes with $K_1 \subseteq K_2 \subseteq \cdots \subseteq K_n$ is called a filtration of length $n$. $K_i$ may be the empty complex, and $K_i = K_{i+1}$ is allowed.

**Persistent homology.** Let $K_1, \dots, K_n$ be a filtration. The representation $V$ of the one-way line quiver with $V_i = H_p(K_i; F)$ for $1 \le i \le n$ and $V_{a_i} = J^{K_i, K_{i+1}}_p$ for $1 \le i \le n - 1$ is called the $p$-th persistent homology of the filtration (with coefficients in $F$). By (1) below it is a persistence module, and its barcode is called the $p$-th barcode of the filtration (with coefficients in $F$).

The following hold. $K_1, \dots, K_n$ is a filtration, $V$ is its $p$-th persistent homology, and $1 \le i \le j \le n$.

1. (It is a persistence module) Every $H_p(K_i; F)$ is a finite-dimensional vector space over $F$ and $V_{a_i}$ is $F$-linear. The composite map from $V_i$ to $V_j$ is $J^{K_i,K_j}_p$.
2. (Meaning of the bars) The number of bars of the $p$-th barcode containing the interval $[i, j]$ is $r_{i,j}(V) = \operatorname{rank} J^{K_i,K_j}_p$, and
   $$
   \begin{aligned}
   r_{i,j}(V) &= \dim_F Z_p(K_i; F) \\
   &\quad - \dim_F\bigl(j_p(Z_p(K_i; F)) \\
   &\qquad\quad \cap B_p(K_j; F)\bigr).
   \end{aligned}
   $$
   Here $j_p$ is the one for $K_i \subseteq K_j$. In particular the number of bars containing $i$ is $\dim_F H_p(K_i; F)$.
3. (No bars) If $K_n$ has no $p$-simplices, for example if $p < 0$, then the $p$-th barcode has no bars.
:::

(1)에서 유한차원인 까닭은 이렇습니다. 사슬군의 (6)의 (ii)에 의해 $C_p(K_i; F)$는 유한차원이고, 순환과 경계의 (6)에 의해 $Z_p(K_i; F)$는 그 부분공간이므로 [[basis-extension-over-a-field|체 위의 기저의 확장]]의 (5)에 의해 유한차원이며, $H_p(K_i; F)$는 그것의 몫공간입니다. 합성 사상이 $J^{K_i,K_j}_p$인 것은 기본 붕괴와 호몰로지의 (1)의 $J^{L,K}_p \circ J^{M,L}_p = J^{M,K}_p$를 되풀이해 쓴 것이고, $i = j$이면 두 사상은 모두 항등함수입니다.

(2)의 앞부분은 지속성 가군의 바코드의 (1)입니다. 식은 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에서 나옵니다. $z \in Z_p(K_i; F)$를 $j_p(z) + B_p(K_j; F)$로 보내는 선형사상 $Z_p(K_i; F) \to H_p(K_j; F)$의 상은 $J^{K_i,K_j}_p$의 상과 같습니다. 그 핵은 $j_p(z) \in B_p(K_j; F)$인 $z$ 전체이고, $j_p$는 단사이므로 핵의 차원은 $j_p(Z_p(K_i; F)) \cap B_p(K_j; F)$의 차원입니다.

(3)에서는 모든 $K_i$에 $p$-단체가 없으므로 단체 호몰로지의 (3)에 의해 $V$가 영표현입니다.

## 직관

점들을 하나씩 놓고 변을 잇고 삼각형을 채워 가는 과정을 떠올립시다. 처음에는 조각이 여러 개이다가 변이 놓이면 이어집니다. 변이 한 바퀴를 돌면 구멍이 생기고, 삼각형이 채워지면 구멍이 메워집니다. 각 순간의 호몰로지는 그 순간에 구멍이 몇 개인지만 말해 줍니다. 지속 호몰로지는 이 순간의 구멍이 저 순간의 구멍과 같은 것인지까지 기억합니다.

기억하는 방법은 포함이 주는 사상입니다. $K_i$의 순환은 $K_j$에서도 순환입니다. 다만 $K_j$에서는 새로 들어온 단체 덕분에 경계가 되어 있을 수 있습니다. 그러면 그 구멍은 그 사이에 메워진 것입니다. (2)의 식은 $K_i$의 순환 가운데 $K_j$에서 경계가 되어 버린 것을 뺀 나머지의 차원입니다.

바코드를 그릴 수 있는 것은 [[barcode-of-a-persistence-module|지속성 가군의 분류]] 덕분입니다. 계수가 체여야 벡터공간의 열이 되고, 그래야 구간으로 나뉩니다. 점의 자료에서 여과를 만드는 방법, 바코드가 자료의 작은 변화에 얼마나 흔들리는지, 빨리 계산하는 방법은 이 항목에서 다루지 않습니다.

## 예시와 반례

:::example[삼각형을 채워 가기]
꼭짓점 $1$, $2$, $3$에서 시작해 다음 순서로 단체를 더합니다.

- $K_1 = \{\{1\}, \{2\}, \{3\}\}$
- $K_2 = K_1 \cup \{\{1, 2\}, \{2, 3\}\}$
- $K_3 = K_2 \cup \{\{1, 3\}\}$
- $K_4 = K_3 \cup \{\{1, 2, 3\}\}$

$p = 0$이면 $\dim_F H_0(K_i; F)$는 차례로 $3, 1, 1, 1$입니다. $H_0(K_1; F)$의 세 류는 $K_2$에서 모두 같은 류가 되고 그 류는 $K_4$까지 $0$이 아니므로 $r_{1,2} = r_{1,3} = r_{1,4} = 1$이고 $r_{2,2} = r_{2,3} = r_{2,4} = 1$입니다. 막대는 $[1, 4]$ 하나와 $[1, 1]$ 두 개입니다. 처음의 세 조각 가운데 둘은 곧바로 다른 조각에 합쳐지고 하나는 끝까지 남습니다.

$p = 1$이면 $K_1$, $K_2$에는 $0$이 아닌 순환이 없고, $K_3$에서는 $z = e_{\{1,2\}} + e_{\{2,3\}} - e_{\{1,3\}}$이 $Z_1$을 생성합니다. $K_4$에서는 $\partial_2(e_{\{1,2,3\}}) = e_{\{2,3\}} - e_{\{1,3\}} + e_{\{1,2\}} = z$이므로 $H_1(K_4; F) = \{0\}$입니다. 막대는 $[3, 3]$ 하나입니다. 구멍은 $K_3$에서 태어나 $K_4$에서 메워집니다.
:::

:::figure{name="persistent-homology-of-a-filtration" alt="위에는 속이 빈 삼각형 K₃과 속을 채운 삼각형 K₄, 아래에는 시각 1부터 4까지의 바코드. 0번째 막대 셋 가운데 하나만 끝까지 가고, 1번째 막대는 시각 3에만 있다."}
예시 "삼각형을 채워 가기"의 여과와 바코드입니다. 회색 띠가 구간 $[i, j]$이고, 굵은 막대가 그 구간 전체를 포함하는 막대입니다. 그 개수가 (2)의 $r_{i,j}(V)$입니다. 두 시각 가운데 작은 것을 $i$로 읽습니다. $[3, 3]$을 $[3, 4]$로 늘리면 구멍이 메워져 $p = 1$의 굵은 막대가 사라집니다.
:::

:::counterexample[시각마다의 호몰로지는 같지만 바코드가 다른 두 여과]
$T$를 꼭짓점이 $1$, $2$, $3$이고 세 변이 모두 있으며 $2$-단체가 없는 복합체, $T'$을 꼭짓점이 $4$, $5$, $6$인 같은 모양의 복합체라 합시다. 여과 $T \subseteq T$에서는 $H_1$의 차원이 $1, 1$이고 사상이 항등함수이므로 막대는 $[1, 2]$ 하나입니다. 여과 $T \subseteq T \cup \{\{1, 2, 3\}\} \cup T'$에서도 $H_1$의 차원은 $1, 1$입니다. 그러나 처음의 구멍은 메워지고 새 구멍이 생긴 것이므로 사상은 영사상이고, 막대는 $[1, 1]$과 $[2, 2]$입니다. 시각마다의 차원만으로는 이 둘을 구별하지 못합니다.
:::

## 확인 질문

:::check[$p = 0$일 때, $[2, 2]$에서 태어나는 막대가 있으려면 $K_2$에 무엇이 새로 생겨야 할까요?]
$K_1$의 어느 꼭짓점과도 이어지지 않는 새 조각이 있어야 합니다. $K_1$의 꼭짓점에 이어진 새 꼭짓점은 이미 있던 류와 같은 류를 주므로 막대를 만들지 않습니다. 새 조각이 $K_3$에서 다른 조각에 이어지면 그 막대가 $[2, 2]$에서 끝날 수 있습니다.
:::

:::check[$\dim_F H_p(K_i; F)$가 모든 $i$에서 $0$이면 바코드는 어떻게 될까요?]
막대가 없습니다. 막대는 길이와 관계없이 적어도 한 시각을 포함하고, (2)에 의해 시각 $i$를 포함하는 막대의 개수가 $\dim_F H_p(K_i; F)$이기 때문입니다.
:::
