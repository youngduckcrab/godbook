---
title: 다양체의 차원
title_en: Dimension of a Variety
aliases: [준사영 다양체의 차원, 기약인 닫힌집합의 사슬, 대수적 집합의 차원, 점을 지나는 사슬, dimension of a quasi-projective variety, chain of irreducible closed subsets]
kind: definition
field: algebraic-geometry
msc: ["14A10", "13C15"]
level: undergrad
summary: 준사영 다양체의 차원을 기약인 닫힌집합을 하나씩 키워 가는 사슬의 가장 큰 길이로 정한다. 대수적 집합에서는 좌표환의 크룰 차원과 같고, 기약인 다양체에서는 공집합이 아닌 열린집합으로 바꾸어도, 쌍유리 동치인 것으로 바꾸어도 변하지 않는다. 기약인 다양체의 모든 점에서 차원이 하나씩 늘어나는 사슬이 전체까지 이어진다.
requires: [metric-space-is-hausdorff, finite-set, integral-domain, algebraically-closed-field, polynomial-ring-in-several-variables, algebraic-set, dimension-over-a-field, interior-and-closure, homeomorphism, irreducible-topological-space, irreducible-components-of-a-space, coordinate-ring-of-an-algebraic-set, polynomial-map-between-algebraic-sets, minimal-prime-ideals, ring-of-fractions, finitely-generated-algebra, noether-normalization, krull-dimension, height-of-a-prime-ideal, dimension-and-algebraic-independence, minimal-primes-over-an-element-of-an-affine-domain, height-and-dimension-in-affine-domains, projective-space-over-a-field, projective-algebraic-set, regular-functions-on-quasi-projective-varieties, regular-map, agreement-of-regular-maps, rational-maps-of-quasi-projective-varieties]
sources:
  - ref: stacks-project-topology
    loc: "절 Krull dimension, Definition 0055, topology.tex:1391–1419"
    checked: original
    note: "출처는 아무 위상공간에서 기약인 닫힌집합의 사슬의 길이의 상한을 차원이라 하고, 공집합의 차원을 −∞ 로 둔다. 이 항목은 준사영 다양체에서만 정하고 공집합의 차원은 정하지 않는다. 출처가 점 x 에서의 차원으로 정하는 수는 x 를 품는 열린집합의 차원의 최솟값이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, Definition 3.4 와 그 뒤의 문단 (p.9)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고, 기약인 대수적 집합의 차원을 좌표환의 분수체의 초월차수로 정한다. 이 항목은 사슬로 정하고, (5)의 둘째 문장이 두 정의를 잇는다. 출처는 ℂⁿ 의 차원이 n 이고 기약인 부분다양체의 사슬을 차원마다 하나씩 있는 사슬로 늘릴 수 있다고 증명 없이 적는다. (6)의 (i)이 뒤의 것에 해당한다."
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Remark 1.17, Remark 1.18 (p.6)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고 차원은 유리함수체의 초월차수이다. 1.18 은 기약인 다양체의 열린집합의 차원이 전체와 같다는 것이며 (2)의 첫 문장에 해당한다."
  - ref: stacks-project-algebra
    loc: "절 Dimension of finite type algebras over fields, Lemma 00OT, Lemma 00OU, algebra.tex:27804–27886"
    checked: original
    note: "체 위의 유한생성 대수의 스펙트럼에서, 점에서의 차원이 그 점을 지나는 기약성분의 차원의 최댓값과 같고, 닫힌 점이면 국소환의 차원과 같다는 것이다. (6)의 (ii)가 이것을 준사영 다양체의 점에서 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $\mathbb{P}^N(k)$와 $\mathbb{P}(W)$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. 준사영 다양체와 $\mathcal{O}(X)$, 국소환 $\mathcal{O}_{X,p}$, $k^N$의 부분집합을 준사영 다양체로 보는 약속은 [[regular-functions-on-quasi-projective-varieties|준사영 다양체의 정칙함수]]의 것이고, 아핀은 [[regular-map|정칙사상]]의 것이다. 좌표환 $k[V]$는 [[coordinate-ring-of-an-algebraic-set|좌표환]], 크룰 차원 $\operatorname{kdim}$은 [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]], 기약은 [[irreducible-topological-space|기약인 위상공간]], 기약 성분은 [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 것이다.

**기약인 닫힌집합의 사슬.** $X$가 공집합이 아닌 준사영 다양체이고 $n$이 $0$ 이상인 정수라 하자. $X$의 기약인 닫힌집합의 열 $Z_0, Z_1, \dots, Z_n$이 모든 $i \in \{1, \dots, n\}$에서 $Z_{i-1} \subseteq Z_i$, $Z_{i-1} \ne Z_i$를 만족하면, 이 열을 $X$의 길이 $n$인 **기약인 닫힌집합의 사슬**(chain of irreducible closed subsets)이라 한다.

**차원.** $X$에 길이 $n$인 기약인 닫힌집합의 사슬이 있고 길이 $n + 1$인 것은 없으면, $X$의 **차원**(dimension)이 $n$이라 하고 $\dim X = n$으로 쓴다. 이런 $n$은 많아야 하나이다. (3)에서 보이듯이 공집합이 아닌 준사영 다양체에는 이런 $n$이 언제나 있다. 공집합에는 차원을 정하지 않는다.

다음이 성립한다. $X$와 $Y$는 공집합이 아닌 준사영 다양체이다.

1. (아핀) $V \subseteq k^N$이 공집합이 아닌 [[algebraic-set|대수적 집합]]이면 $V$의 차원이 있고 $\dim V = \operatorname{kdim} k[V] \le N$이다. $\dim k^N = N$이다. $X$가 아핀이면 $\dim X = \operatorname{kdim} \mathcal{O}(X)$이다. $X$와 $Y$가 [[homeomorphism|위상동형]]이면 $\dim X = \dim Y$이고, 특히 동형인 두 준사영 다양체의 차원은 같다.
2. (기약인 경우의 열린집합) $X$가 기약이고 $U$가 $X$의 공집합이 아닌 열린집합이면 $\dim U = \dim X$이다. $X \subseteq \mathbb{P}^N(k)$가 기약이고 $\overline{X}$가 $\mathbb{P}^N(k)$에서의 폐포이면 $\dim \overline{X} = \dim X \le N$이다. $\dim \mathbb{P}^N(k) = N$이다.
3. (성분) $X$의 차원은 언제나 있다. $s \ge 1$이고 $Z_1, \dots, Z_s$가 $X = Z_1 \cup \cdots \cup Z_s$인 $X$의 공집합이 아닌 닫힌집합이면 $\dim X$는 $\dim Z_1, \dots, \dim Z_s$ 가운데 가장 큰 수이다. 특히 $\dim X$는 $X$의 기약 성분의 차원 가운데 가장 큰 수이다. $\dim X = 0$인 것은 정확히 $X$가 [[finite-set|유한집합]]일 때이다.
4. (부분집합) $Y \subseteq X$이면 $\dim Y \le \dim X$이다. $X$가 기약이고 $Z$가 $X$의 공집합이 아닌 닫힌집합이며 $Z \ne X$이면 $\dim Z < \dim X$이다. 특히 $X$가 기약이고 $\dim X = 1$이면 $X$의 닫힌집합은 정확히 $X$의 유한 부분집합과 $X$이다.
5. (유리함수체) $X$와 $Y$가 기약이라 하자. $X$와 $Y$가 [[rational-maps-of-quasi-projective-varieties|쌍유리 동치]]이면 $\dim X = \dim Y$이다. $\dim X$는 유리함수체 $k(X)$의 원소의 열로서 $k$ 위에서 [[dimension-and-algebraic-independence|대수적으로 독립]]인 것의 가장 큰 길이이다.
6. (끼워 넣기와 점을 지나는 사슬)
   - (i) $X$가 기약이고 $Z$가 $X$의 기약인 닫힌집합이라 하자. $m = \dim Z$, $n = \dim X$이면, $Z_m = Z$이고 $Z_n = X$이며 $m \le i \le n$인 모든 $i$에서 $\dim Z_i = i$인 $X$의 기약인 닫힌집합 $Z_m \subseteq Z_{m+1} \subseteq \cdots \subseteq Z_n$이 있다. 특히 $X$의 모든 점 $p$에서 $Z_0 = \{p\}$이고 $Z_n = X$인 길이 $n$의 사슬이 있다.
   - (ii) $p \in X$이면 다음 세 수는 같다: $p$를 원소로 갖는 $X$의 기약 성분의 차원 가운데 가장 큰 수, $\operatorname{kdim} \mathcal{O}_{X,p}$, $Z_0 = \{p\}$인 $X$의 기약인 닫힌집합의 사슬의 가장 큰 길이. $X$를 $p$를 품는 $X$의 열린집합으로 바꾸어도 이 수는 변하지 않는다. $X$가 기약이면 이 수는 $\dim X$이다.
7. (선형인 것) $W$가 $k^N$의 부분공간이면 $W$는 대수적 집합이고 $\dim W = \dim_k W$이다. $W \ne \{0\}$이 $k^{N+1}$의 부분공간이면 $\dim \mathbb{P}(W) = \dim_k W - 1$이다. $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다.
:::

:::english
Let $k$ be an algebraically closed field. $\mathbb{P}^N(k)$ and $\mathbb{P}(W)$ are those of projective space over a field. Quasi-projective varieties, $\mathcal{O}(X)$, the local ring $\mathcal{O}_{X,p}$, and the convention of viewing subsets of $k^N$ as quasi-projective varieties are those of regular functions on quasi-projective varieties, and affine is that of regular maps. The coordinate ring $k[V]$, the Krull dimension $\operatorname{kdim}$, irreducibility, and irreducible components are as in the respective entries.

**Chains of irreducible closed subsets.** Let $X$ be a nonempty quasi-projective variety and $n \ge 0$ an integer. A sequence $Z_0, Z_1, \dots, Z_n$ of irreducible closed subsets of $X$ with $Z_{i-1} \subseteq Z_i$ and $Z_{i-1} \ne Z_i$ for all $i \in \{1, \dots, n\}$ is called a **chain of irreducible closed subsets** of $X$ of length $n$.

**Dimension.** If $X$ has a chain of irreducible closed subsets of length $n$ and none of length $n + 1$, we say that the **dimension** of $X$ is $n$ and write $\dim X = n$. There is at most one such $n$. As shown in (3), such an $n$ always exists for a nonempty quasi-projective variety. No dimension is assigned to the empty set.

The following hold, where $X$ and $Y$ are nonempty quasi-projective varieties.

1. (Affine) If $V \subseteq k^N$ is a nonempty algebraic set, then $V$ has a dimension and $\dim V = \operatorname{kdim} k[V] \le N$. We have $\dim k^N = N$. If $X$ is affine, then $\dim X = \operatorname{kdim} \mathcal{O}(X)$. If $X$ and $Y$ are homeomorphic, then $\dim X = \dim Y$; in particular isomorphic quasi-projective varieties have the same dimension.
2. (Open subsets, irreducible case) If $X$ is irreducible and $U$ is a nonempty open subset of $X$, then $\dim U = \dim X$. If $X \subseteq \mathbb{P}^N(k)$ is irreducible and $\overline{X}$ is its closure in $\mathbb{P}^N(k)$, then $\dim \overline{X} = \dim X \le N$. We have $\dim \mathbb{P}^N(k) = N$.
3. (Components) The dimension of $X$ always exists. If $s \ge 1$ and $Z_1, \dots, Z_s$ are nonempty closed subsets of $X$ with $X = Z_1 \cup \cdots \cup Z_s$, then $\dim X$ is the largest of $\dim Z_1, \dots, \dim Z_s$. In particular $\dim X$ is the largest of the dimensions of the irreducible components of $X$. We have $\dim X = 0$ if and only if $X$ is a finite set.
4. (Subsets) If $Y \subseteq X$, then $\dim Y \le \dim X$. If $X$ is irreducible and $Z$ is a nonempty closed subset of $X$ with $Z \ne X$, then $\dim Z < \dim X$. In particular, if $X$ is irreducible and $\dim X = 1$, then the closed subsets of $X$ are exactly the finite subsets of $X$ and $X$.
5. (Function field) Let $X$ and $Y$ be irreducible. If $X$ and $Y$ are birationally equivalent, then $\dim X = \dim Y$. The number $\dim X$ is the greatest length of a sequence of elements of the function field $k(X)$ that is algebraically independent over $k$.
6. (Refinement, and chains through a point)
   - (i) Let $X$ be irreducible and let $Z$ be an irreducible closed subset of $X$. If $m = \dim Z$ and $n = \dim X$, then there are irreducible closed subsets $Z_m \subseteq Z_{m+1} \subseteq \cdots \subseteq Z_n$ of $X$ with $Z_m = Z$, $Z_n = X$ and $\dim Z_i = i$ for all $i$ with $m \le i \le n$. In particular, for every point $p$ of $X$ there is a chain of length $n$ with $Z_0 = \{p\}$ and $Z_n = X$.
   - (ii) If $p \in X$, then the following three numbers are equal: the largest of the dimensions of the irreducible components of $X$ containing $p$; $\operatorname{kdim} \mathcal{O}_{X,p}$; the greatest length of a chain of irreducible closed subsets of $X$ with $Z_0 = \{p\}$. This number does not change if $X$ is replaced by an open subset of $X$ containing $p$. If $X$ is irreducible, this number is $\dim X$.
7. (Linear case) If $W$ is a subspace of $k^N$, then $W$ is an algebraic set and $\dim W = \dim_k W$. If $W \ne \{0\}$ is a subspace of $k^{N+1}$, then $\dim \mathbb{P}(W) = \dim_k W - 1$. Here $\dim_k$ is the dimension over a field.
:::

## 직관

점은 0차원, 곡선은 1차원, 곡면은 2차원이라고 말할 때 우리는 무엇을 세고 있을까요? 곡면 안에 곡선이 있고 곡선 안에 점이 있습니다. 곡면이 한 덩어리라면, 그 안의 닫힌 도형 가운데 곡면보다 작고 한 덩어리인 것은 곡선이거나 점입니다. 점에서 시작해 한 덩어리인 닫힌 도형을 조금씩 키우며 몇 번이나 키울 수 있는지 세면 차원이 나옵니다. 좌표도 함수도 쓰지 않고 위상만으로 세는 방법입니다.

이 방법이 쓸모 있는 까닭은 환의 말과 정확히 맞기 때문입니다. 대수적 집합에서 기약인 닫힌집합은 좌표환의 소 아이디얼과 짝을 이루고 포함관계는 뒤집힙니다. 그래서 (1)은 정의를 옮겨 적은 것에 가깝습니다. 반면 보통의 유클리드 공간에 이 정의를 쓰면 재미있는 것이 나오지 않습니다. 하우스도르프 공간에서 기약인 집합은 한 점뿐이기 때문입니다. 자리스키 위상은 열린집합이 몹시 커서 이런 세기가 뜻을 가집니다.

(2)는 차원이 어느 작은 조각에서 재어도 같다는 말입니다. 곡면에서 곡선 하나를 지워도 여전히 곡면입니다. 이것 덕분에 준사영 다양체의 차원은 아핀 조각 하나에서 구하면 되고, 유리함수체만 보아도 알 수 있습니다. 기약이라는 조건은 뺄 수 없습니다. 평면과 직선을 한데 모은 도형에서는 어디를 보느냐에 따라 값이 다릅니다. 그럴 때는 (6)의 (ii)처럼 점마다 따로 셉니다.

(6)의 (i)은 앞의 [[height-and-dimension-in-affine-domains|체 위의 유한생성 정역의 높이와 차원]]을 도형의 말로 옮긴 것입니다. 기약인 다양체 안에서는 어느 점에서 출발해도, 차원을 하나씩만 올리면서 전체까지 갈 수 있습니다. 중간에 건너뛸 수밖에 없는 자리가 없습니다.

## 성질의 증명

:::proof
길이 $n + 1$인 사슬의 앞 $n + 1$개는 길이 $n$인 사슬이므로, 길이 $n$인 사슬이 없으면 더 긴 사슬도 없다. 따라서 차원이 될 수 있는 $n$은 많아야 하나이고, $\dim X = n$이면 $X$의 모든 사슬의 길이는 $n$ 이하이다. $A \subseteq Y$, $Y \subseteq X$이면 $A$가 $Y$의 부분집합으로서 기약인 것과 $X$의 부분집합으로서 기약인 것은 같다(기약인 위상공간의 정의). 이것을 말없이 쓴다.

**1의 증명.** $V$의 기약인 닫힌집합과 $k[V]$의 소 아이디얼은 포함을 뒤집는 전단사로 짝지어진다(좌표환의 (5)의 (ii)). 따라서 $Z_0, \dots, Z_n$이 $V$의 사슬인 것은 정확히 $Z_n, \dots, Z_0$에 대응하는 소 아이디얼의 열이 $k[V]$의 소 아이디얼의 사슬일 때이다. $k[V]$는 원소 $N$개로 생성되는 가환 $k$-[[finitely-generated-algebra|대수]]이므로(좌표환의 (1)) 크룰 차원이 유한하고 $N$ 이하이다([[noether-normalization|뇌터 정규화]]의 (1), [[dimension-and-algebraic-independence|유한생성 대수의 크룰 차원과 대수적 독립]]의 (1), (3)). 그러므로 $\dim V = \operatorname{kdim} k[V] \le N$이다. $k$는 무한집합이므로(대수적으로 닫힌 체의 (4)) $k[k^N]$은 [[polynomial-ring-in-several-variables|다항식환]]이고(좌표환의 (2)의 (iv)), 그 크룰 차원은 $N$이다(유한생성 대수의 크룰 차원과 대수적 독립의 (3)).

위상동형사상은 기약인 닫힌집합을 기약인 닫힌집합으로 옮기고(기약인 위상공간의 (5)) 포함관계를 지키므로 사슬을 같은 길이의 사슬로 옮긴다. 동형사상은 위상동형사상이다(정칙사상의 (1)의 (i)). $X$가 아핀이면 $X \cong V$인 공집합이 아닌 대수적 집합 $V$가 있고 $\mathcal{O}(X) \cong \mathcal{O}(V) = k[V]$이다(정칙사상의 (1)의 (iv), 준사영 다양체의 정칙함수의 (5)). 동형인 두 환의 크룰 차원은 같다(소 아이디얼의 사슬과 크룰 차원의 (1)의 (iii)).

**2의 증명.** 아직 차원이 있는지 모르는 $X$에 대해서 "$\dim X = n$"은 "$X$의 차원이 있고 $n$이다"라는 뜻이다.

*주열린집합.* $X$가 기약인 아핀 다양체이고 $h \in \mathcal{O}(X)$, $h \ne 0$이라 하자. $D_X(h) = \{p \in X : h(p) \ne 0\}$의 차원이 $\dim X$임을 보인다. 동형으로 옮겨 $X = V$가 대수적 집합이라 해도 된다. $A = k[V]$는 [[integral-domain|정역]]이고(좌표환의 (2)의 (ii)), $D_V(h)$는 아핀이며(정칙사상의 (5)의 (i)) $\mathcal{O}(D_V(h)) \cong A_h$이다(준사영 다양체의 정칙함수의 (5)). [[minimal-primes-over-an-element-of-an-affine-domain|체 위의 유한생성 정역에서 원소 하나로 자르기]]의 (1)과 (1)에 의해
$$
\begin{aligned}
\dim D_V(h) &= \operatorname{kdim} A_h \\
&= \operatorname{kdim} A = \dim V
\end{aligned}
$$
이다.

*두 아핀 열린집합.* $X$가 기약인 준사영 다양체이고 $U$와 $U'$이 $X$의 공집합이 아닌 아핀 열린집합이라 하자. $U$와 $U'$은 기약이고 서로 만난다(기약인 위상공간의 (4), (1)). $p \in U \cap U'$이면 $p \in D_U(h) = D_{U'}(h')$인 $h \in \mathcal{O}(U)$와 $h' \in \mathcal{O}(U')$이 있다([[agreement-of-regular-maps|조밀한 집합에서 같은 정칙사상과 아핀 열린집합]]의 (2)의 (iii)). $h(p) \ne 0$이고 $h'(p) \ne 0$이므로 앞에서 보인 것에 의해 $\dim U = \dim D_U(h) = \dim D_{U'}(h') = \dim U'$이다. $X$에는 공집합이 아닌 아핀 열린집합이 있으므로(같은 항목의 (2)의 (i)), 그것들의 공통인 차원을 $n$이라 하자.

*전체.* $Z_0, \dots, Z_l$이 $X$의 사슬이라 하자. $q \in Z_0$이고 $q$를 품는 아핀 열린집합 $U$를 잡는다. $Z_i \cap U$는 $U$의 기약인 닫힌집합이고 $X$에서의 [[interior-and-closure|폐포]]는 $Z_i$이다(기약인 위상공간의 (4)). 따라서 $Z_0 \cap U, \dots, Z_l \cap U$는 서로 다르고 $U$의 사슬이므로 $l \le n$이다. 거꾸로 $U$가 공집합이 아닌 아핀 열린집합이고 $T_0, \dots, T_n$이 $U$의 사슬이면, $X$에서의 폐포 $\overline{T_i}$는 기약이고(기약인 위상공간의 (3)) $\overline{T_i} \cap U = T_i$이므로 $\overline{T_0}, \dots, \overline{T_n}$은 $X$의 사슬이다. 그러므로 $\dim X = n$이다. $U$가 $X$의 공집합이 아닌 아무 열린집합이면, $U$는 기약인 준사영 다양체이고 $U$의 공집합이 아닌 아핀 열린집합은 $X$의 아핀 열린집합이므로 $\dim U = n$이다.

*폐포와 사영공간.* $X \subseteq \mathbb{P}^N(k)$가 기약이라 하자. $X = C \cap G$이고 $C$는 닫힌집합, $G$는 열린집합이면 $\overline{X} \subseteq C$이므로 $X = \overline{X} \cap G$이다. $\overline{X}$는 기약이고 $X$는 그 공집합이 아닌 열린집합이므로 $\dim \overline{X} = \dim X$이다. $\overline{X} \cap U_i \ne \emptyset$인 좌표조각 $U_i$를 잡으면, $\overline{X} \cap U_i$는 $\overline{X}$의 열린집합이고 $k^N$의 대수적 집합과 위상동형이므로([[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 (4)) $\dim \overline{X} \le N$이다. $\mathbb{P}^N(k)$는 기약이고(같은 항목의 (7)) $U_1$은 $k^N$과 위상동형이므로 $\dim \mathbb{P}^N(k) = N$이다.

**3의 증명.** $X = Z_1 \cup \cdots \cup Z_s$이고 $Z_j$가 모두 공집합이 아닌 닫힌집합이며 차원이 있다고 하자. $Z_j$의 사슬은 $X$의 사슬이다. 거꾸로 $T_0, \dots, T_l$이 $X$의 사슬이면 $T_l$은 기약이므로 $T_l \subseteq Z_j$인 $j$가 있고(기약인 위상공간의 (2)), 이 사슬은 $Z_j$의 사슬이므로 $l \le \dim Z_j$이다. 그러므로 $\dim X$가 있고 그 값은 $\dim Z_1, \dots, \dim Z_s$ 가운데 가장 큰 수이다. $X$는 유한 개의 기약 성분의 합집합이고(준사영 다양체의 정칙함수의 (1)의 (iii)) 기약 성분은 닫혀 있으며(위상공간의 기약 성분의 (2), (3)) (2)에 의해 차원이 있다. 따라서 $X$의 차원은 언제나 있고, 처음에 둔 "차원이 있다"는 가정은 늘 성립한다.

한 점 집합은 닫혀 있고(사영 대수적 집합과 자리스키 위상의 (2)) 기약이다. $\dim X = 0$이고 $C$가 $X$의 기약 성분이며 $p \in C$이면, $C \ne \{p\}$일 때 $\{p\}, C$가 길이 $1$인 사슬이 되므로 $C = \{p\}$이다. 성분은 유한 개이므로 $X$는 유한집합이다. 거꾸로 $X$가 유한집합이면 $X$는 유한 개의 한 점 집합의 합집합이고 한 점 집합의 차원은 $0$이므로 $\dim X = 0$이다.

**4의 증명.** $T_0, \dots, T_l$이 $Y$의 사슬이면 $X$에서의 폐포 $\overline{T_i}$는 기약이고 $\overline{T_i} \cap Y = T_i$이므로 $\overline{T_0}, \dots, \overline{T_l}$은 $X$의 사슬이다. 따라서 $\dim Y \le \dim X$이다. $X$가 기약이고 $Z$가 $X$가 아닌 닫힌집합이면, $Z$의 길이 $\dim Z$인 사슬의 뒤에 $X$를 붙인 것도 $X$의 사슬이다. 마지막 항이 $Z$에 포함되므로 $X$와 다르기 때문이다. 따라서 $\dim Z + 1 \le \dim X$이다. $X$가 기약이고 $\dim X = 1$이면 $X$가 아닌 닫힌집합은 공집합이거나 $0$차원이고, (3)에 의해 유한집합이다. 유한집합은 닫혀 있다.

**5의 증명.** $X$와 $Y$가 쌍유리 동치이면 $X$와 $Y$의 공집합이 아닌 열린집합 $U$와 $U'$이 있어 $U \cong U'$이다(준사영 다양체의 유리함수체와 유리사상의 (5)). (2)와 (1)에 의해 $\dim X = \dim U = \dim U' = \dim Y$이다.

$n = \dim X$라 하자. $U$가 $X$의 공집합이 아닌 아핀 열린집합이면 $\mathcal{O}(U)$는 유한생성 가환 $k$-대수이고 $\operatorname{kdim} \mathcal{O}(U) = \dim U = n$이다. $(\ast)$ 또 $\mathcal{O}(U)$에서 $k(X)$로의 단사인 $k$-대수 준동형이 있고, 그 상은 $U \subseteq \operatorname{Dom} f$인 $f \in k(X)$ 전체이다(준사영 다양체의 유리함수체와 유리사상의 (2)의 (ii)). $\mathcal{O}(U)$에는 $k$ 위에서 대수적으로 독립인 길이 $n$의 열이 있으므로(유한생성 대수의 크룰 차원과 대수적 독립의 (2)) $k(X)$에도 있다. 거꾸로 $f_1, \dots, f_l \in k(X)$가 $k$ 위에서 대수적으로 독립이라 하자. $\operatorname{Dom} f_1, \dots, \operatorname{Dom} f_l$은 공집합이 아닌 열린집합이고 $X$는 기약이므로 그 교집합은 공집합이 아닌 열린집합이다($l = 0$이면 $X$이다). 여기에 포함되는 공집합이 아닌 아핀 열린집합 $U$를 잡으면 $f_1, \dots, f_l$은 $\mathcal{O}(U)$의 원소에서 오고, 그 원소들도 $k$ 위에서 대수적으로 독립이다. $(\ast)$와 유한생성 대수의 크룰 차원과 대수적 독립의 (2)에 의해 $l \le n$이다.

**6의 증명.** (i) $q \in Z$이고 $q$를 품는 $X$의 아핀 열린집합 $U$를 잡는다. $A = \mathcal{O}(U)$는 유한생성 가환 $k$-대수이면서 정역이고 $\operatorname{kdim} A = n$이다. $U$를 동형인 대수적 집합으로 옮겨 보면, $Z \cap U$ 위에서 $0$인 $A$의 원소 전체 $Q$는 소 아이디얼이고 $A/Q \cong \mathcal{O}(Z \cap U)$이다(좌표환의 (4)). (2)와 (1)에 의해 $\operatorname{kdim} A/Q = \dim (Z \cap U) = m$이므로 체 위의 유한생성 정역의 높이와 차원의 (1)에 의해 $Q$의 [[height-of-a-prime-ideal|높이]]는 $n - m$이다. 그러므로 $Q_{n-m} = Q$인 $A$의 소 아이디얼의 사슬 $Q_0, \dots, Q_{n-m}$이 있다. $m \le i \le n$일 때 $Q_{n-i}$에 대응하는 $U$의 기약인 닫힌집합의 $X$에서의 폐포를 $Z_i$라 하자. $Z_m = \overline{Z \cap U} = Z$이고, $Z_m, \dots, Z_n$은 $X$의 사슬이다. (4)에 의해 이웃한 둘의 차원은 $1$ 이상 늘어난다. $\dim Z_m = m$이고 $\dim Z_n \le n$이며 $n - m$번 늘어나므로 모든 $i$에서 $\dim Z_i = i$이다. $\dim Z_n = n$이므로 (4)에 의해 $Z_n = X$이다. 마지막 문장은 $Z = \{p\}$, $m = 0$인 경우이다.

(ii) $p$를 원소로 갖는 $X$의 기약 성분의 차원 가운데 가장 큰 수를 $c$라 하자. $U$가 $p$를 품는 $X$의 열린집합이면, $p$를 원소로 갖는 $U$의 기약 성분은 정확히 $p$를 원소로 갖는 $X$의 기약 성분 $C$에 대한 $C \cap U$이고(위상공간의 기약 성분의 (5)) $\dim (C \cap U) = \dim C$이다. 따라서 $c$는 $X$를 $U$로 바꾸어도 같다.

$Z_0 = \{p\}$인 사슬 $Z_0, \dots, Z_l$에서 $Z_l$은 어느 기약 성분 $C$에 포함되고(위상공간의 기약 성분의 (3)) $p \in C$이므로 $l \le \dim C \le c$이다. $\dim C = c$인 $p \in C$를 잡으면 (i)에 의해 $C$에, 따라서 $X$에 $Z_0 = \{p\}$인 길이 $c$의 사슬이 있다.

$\operatorname{kdim} \mathcal{O}_{X,p} = c$를 보이자. $p$를 품는 아핀 열린집합 $U$로 바꾸고(준사영 다양체의 정칙함수의 (7)의 (ii)) 동형으로 옮겨(정칙사상의 (1)의 (iv)) $X = V$가 대수적 집합이라 해도 된다. $\mathcal{O}_{V,p} \cong k[V]_{\mathfrak{m}_p}$이고(준사영 다양체의 정칙함수의 (7)의 (iii)), $\mathfrak{m}_p$는 극대 아이디얼이며(좌표환의 (5)의 (iii)), 이 [[ring-of-fractions|분수환]]의 크룰 차원은 $\mathfrak{m}_p$의 높이이다(소 아이디얼의 높이의 (1)). 체 위의 유한생성 정역의 높이와 차원의 (4)에 의해 그 높이는 $P \subseteq \mathfrak{m}_p$인 $k[V]$의 [[minimal-prime-ideals|극소 소 아이디얼]] $P$에 대한 $\operatorname{kdim} k[V]/P$ 가운데 가장 큰 수이다. 극소 소 아이디얼 $P$는 $V$의 기약 성분 $C = \mathbf{Z}_V(P)$와 하나씩 짝을 이루고(좌표환의 (6)에서 $J = \{0\}$), $P \subseteq \mathfrak{m}_p$인 것은 정확히 $p \in C$일 때이다. $P = \operatorname{Van}_V(C)$이므로(좌표환의 (5)) $k[V]/P \cong k[C]$이고(좌표환의 (4)) (1)에 의해 $\operatorname{kdim} k[V]/P = \dim C$이다. 그러므로 $\operatorname{kdim} \mathcal{O}_{V,p} = c$이다.

$X$가 기약이면 기약 성분은 $X$ 하나이므로 $c = \dim X$이다.

**7의 증명.** $r = \dim_k W$라 하자. $N = 0$이면 $W = k^0$이고 차원은 둘 다 $0$이다. $N \ge 1$이면 $W_0 = k^r \times \{0\}$으로 둘 때 $M(W_0) = W$인 가역행렬 $M \in GL_N(k)$가 있다(체 위의 사영공간의 (5)의 (iii)). $v$를 $Mv$로 보내는 함수 $k^N \to k^N$과 그 역함수는 [[polynomial-map-between-algebraic-sets|다항사상]]이므로 위상동형사상이다. $W_0$은 마지막 $N - r$개의 좌표가 $0$인 점의 집합이므로 대수적 집합이고, 따라서 $W$도 대수적 집합이다. 뒤에 $0$을 붙이는 함수와 앞의 $r$개 좌표만 남기는 함수는 $k^r$과 $W_0$ 사이의 서로 역인 다항사상이므로 $\dim W = \dim W_0 = \dim k^r = r$이다. $W \ne \{0\}$이 $k^{N+1}$의 부분공간이면 $\mathbb{P}(W) \cong \mathbb{P}^{r-1}(k)$이므로(정칙사상의 (4)의 (iii)) $\dim \mathbb{P}(W) = r - 1$이다.
:::

## 예시와 반례

:::example[평면 안의 사슬]
$k^2$에서 $\{(0, 0)\}$, $\mathbf{Z}(X_2 - X_1^2)$, $k^2$은 길이 $2$인 사슬입니다. 가운데에 다른 기약 곡선, 이를테면 $X_1$축을 넣어도 됩니다. $\dim k^2 = 2$이므로 이 사슬에는 더 끼워 넣을 것이 없습니다.
:::

:::example[축과 평면의 합집합]
$X = \mathbf{Z}(X_1X_3, X_2X_3) \subseteq k^3$은 평면 $C_1 = \{x_3 = 0\}$과 직선 $C_2 = \{x_1 = x_2 = 0\}$의 합집합입니다. $\dim C_1 = 2$, $\dim C_2 = 1$이므로 $\dim X = 2$입니다. (6)의 (ii)의 수는 점마다 다릅니다. 점 $(0, 0, 1)$은 $C_2$에만 있으므로 $1$이고, $(1, 0, 0)$에서는 $2$입니다. 원점은 두 성분에 모두 있으므로 큰 쪽인 $2$입니다.
:::

:::example[원뿔곡선과 이차곡면]
$\mathbf{Z}_{\mathbb{P}}(XZ - Y^2) \subseteq \mathbb{P}^2(k)$는 $\mathbb{P}^1(k)$와 동형이므로([[regular-map|정칙사상]]의 (6)) $1$차원입니다. $\mathbb{P}^1(k) \times \mathbb{P}^1(k)$는 $\mathbb{P}^2(k)$와 쌍유리 동치이므로([[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 (6)의 (ii)) (5)에 의해 $2$차원입니다.
:::

:::counterexample[기약이 아닌 다양체의 작은 열린집합]
(2)에서 기약이라는 조건을 뺄 수 없습니다. 위의 $X = C_1 \cup C_2$에서 $x_3 \ne 0$인 점 전체 $U$는 $X$의 공집합이 아닌 열린집합이고, $C_2$에서 원점을 뺀 것이므로 $\dim U = 1$입니다. 그런데 $\dim X = 2$입니다. (4)의 둘째 문장도 그렇습니다. $C_1$은 $X$와 다른 닫힌집합이지만 $\dim C_1 = \dim X$입니다.
:::

:::counterexample[보통 위상에서 센 사슬]
$k = \mathbb{C}$이고 $\mathbb{C}$에 거리로 정한 보통 위상을 준다고 합시다. 거리공간은 하우스도르프 공간이므로([[metric-space-is-hausdorff|거리공간은 하우스도르프]]) 기약인 부분집합은 한 점 집합뿐이고([[irreducible-topological-space|기약인 위상공간]]의 (7)의 (iii)), 기약인 닫힌집합의 사슬은 모두 길이가 $0$입니다. 자리스키 위상에서는 $\{0\}$, $\mathbb{C}$가 길이 $1$인 사슬이므로 $\dim \mathbb{C}^1 = 1$입니다. 보통 위상에서 이렇게 세면 직선도 평면도 $0$차원이 됩니다.
:::

## 확인 질문

:::check[기약인 X 의 기약인 닫힌집합 Z 의 차원이 X 의 차원과 같으면 Z = X 인가?]
그렇습니다. $Z \ne X$이면 (4)에 의해 $\dim Z < \dim X$입니다. $X$가 기약이 아니면 거짓일 수 있습니다. 두 점으로 된 집합과 그 가운데 한 점은 모두 $0$차원입니다.
:::

:::check[기약인 X 에서 Z₀ 이 한 점이고 더 끼워 넣을 것이 없는 사슬 Z₀, …, Z_l 의 마지막 항이 X 이면 l 은 얼마인가?]
$\dim X$입니다. (6)의 (i)을 기약인 $Z_i$와 그 안의 $Z_{i-1}$에 쓰면, $\dim Z_i \ge \dim Z_{i-1} + 2$일 때 둘 사이에 끼워 넣을 것이 있습니다. 그러므로 한 걸음마다 차원이 꼭 $1$씩 늘고, $0$에서 시작해 $\dim X$에서 끝납니다.
:::
