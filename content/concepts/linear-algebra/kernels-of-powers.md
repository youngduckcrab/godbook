---
title: 거듭제곱의 핵과 상의 사슬
title_en: Chains of Kernels and Ranges of Powers
aliases: [핵의 오름 사슬, 상의 내림 사슬, ascending chain of kernels, descending chain of ranges]
kind: theorem
field: linear-algebra
msc: ["15A04"]
level: undergrad
summary: 선형사상 N 의 거듭제곱의 핵은 지수가 커질수록 커지고 상은 작아지며, 이웃한 두 핵이나 두 상이 한 번 같으면 그 뒤로 모두 같다. 유한차원 공간에서는 핵이 달라질 때마다 차원이 하나 이상 늘므로, 지수가 공간의 차원 n 이상이면 핵과 상이 모두 N 의 n 제곱의 것과 같고, 어떤 거듭제곱이 0 으로 보내는 벡터 전체가 N 의 n 제곱의 핵이다.
requires: [function, prime-number, well-ordering-principle, mathematical-induction, vector-space, vector-space-basic-properties, subspace, linear-map, linear-maps-form-a-vector-space, kernel-and-range, dimension, dimension-of-subspace, rank-and-nullity, rank-nullity-theorem, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, power-of-linear-map, standard-basis]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.2 Generalized eigenspaces 의 본문(Definition 3.2 뒤의 오름 사슬과 멈춤), pp.260–261; Lemma 3.3 과 그 증명, p.261"
    checked: original
    note: "출처(pp.260–261)는 A − λI 의 거듭제곱의 핵에 대하여 Ker(A − λI)^k ⊂ Ker(A − λI)^{k+1} 이라 적고, 유한차원 부분공간 E ⊊ F 이면 dim E < dim F 이므로 차원이 무한히 커질 수 없어 어느 지수에서 이웃한 두 핵이 같아진다고 적는다. Lemma 3.3(p.261)은 Ker(A − λI)^k = Ker(A − λI)^{k+1} 이면 모든 r ≥ 0 에서 Ker(A − λI)^{k+r} = Ker(A − λI)^{k+r+1} 이라는 것이다. 이 항목은 A − λI 대신 임의의 선형사상 N 에 대하여 진술하고, 상의 사슬도 함께 진술한다. 출처의 Lemma 3.3 의 증명은 w := (A − λI)^r 로 적어 벡터 v 가 빠져 있다(p.261 의 그림으로 확인했다). (2)의 증명은 그 자리를 w = N^i v 로 쓴 것이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III.1 Self-Composition 의 Lemma le:RangeAndNullChains 와 그 증명, src/jc/jc3.tex:120–184; 예 exam:PolyRankFalls, src/jc/jc3.tex:210–232; III.1 연습문제, src/jc/jc3.tex:289–300, 301–410, 418–433, 448–466; III.2 Strings 의 예 FirstNilMap, src/jc/jc3.tex:589–632; III.2 연습문제, src/jc/jc3.tex:1875–1882"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. le:RangeAndNullChains(jc3.tex:120–139)는 상이 내려가는 사슬, 핵이 올라가는 사슬을 이루고, 어떤 k > 0 보다 작은 지수에서는 포함이 진부분집합이며 k 이상에서는 같다고 진술한다. 증명(jc3.tex:140–184)은 상의 반쪽만 하고(이웃한 두 상이 같으면 t 를 같은 정의역에 쓰는 것이므로 다음 두 상도 같다는 논법은 (2)의 상의 증명과 같은 발상이다) 그 지수가 dim V 이하라고 적으며, 핵의 반쪽은 연습문제 exer:RangeAndNullChains(jc3.tex:448–466)로 둔다. 진부분공간의 차원이 더 작다는 것은 연습문제 exer:PropSubspStrictLowerDimen(jc3.tex:418–433)이다. 진술 뒤 괄호 안 문장(jc3.tex:141–142)은 항등사상을 k = 1 인 경우의 예로 든다. 진술은 j < k 이면 포함이 진부분집합이라 하므로, j = 0 에서 Ran t^0 = Ran t^1 인 항등사상에 맞는 수는 k = 0 이고, 진술의 k > 0 과 맞지 않는다. 예시 '핵의 사슬이 차원보다 먼저 멈추는 3 × 3 행렬'은 exam:PolyRankFalls(jc3.tex:210–232, 𝒫_2 위에서 핵이 지수 2 에서 멈추고 상이 {0} 이 아닌 곳에서 멈추는 사상)와 같은 발상이고, 연습문제(jc3.tex:301–410)의 t_0(𝒫_2 위)과 t_3(ℝ³ 위)도 같은 꼴로 지수 2 에서 멈춘다. 반례 '지수 n − 1 에서는 아직 멈추지 않는 2 × 2 행렬'의 B 는 영행렬이 아니고 제곱이 영행렬인 2 × 2 행렬로, 예 FirstNilMap(jc3.tex:589–632, ℂ² 의 이동 사상)과 같은 연습문제의 t_1 과 같은 종류이다. 확인 질문 'dim V = n 이고 N 의 n + 1 제곱이 영사상이면 N 의 n 제곱도 영사상인가?'는 III.2 의 연습문제(jc3.tex:1875–1882, 2차원 공간에 멱영지수가 3 인 변환이 있는지 묻고 풀이는 le:RangeAndNullChains 로 없다고 답한다)와 같은 발상이다. 연습문제(jc3.tex:289–300)는 영사상과 항등사상의 두 사슬을 묻는다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[vector-space|벡터공간]]이고 $N \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 거듭제곱 $N^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, $\operatorname{Ker}$, $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]]의 것이며, $N$-불변 부분공간은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다. 유한차원과 차원은 [[dimension|유한차원과 차원]]과 [[dimension-of-subspace|부분공간의 차원]]의 것이다. 아래에서 $j$, $k$는 $0$ 이상인 정수이다.

1. (핵은 커지고 상은 작아진다) $\operatorname{Ker} N^0 = \{0_V\}$이고 $\operatorname{Ran} N^0 = V$이다. $j \le k$이면 $\operatorname{Ker} N^j \subseteq \operatorname{Ker} N^k$이고 $\operatorname{Ran} N^k \subseteq \operatorname{Ran} N^j$이다. 또 $\operatorname{Ker} N^k$와 $\operatorname{Ran} N^k$는 $V$의 $N$-불변 부분공간이다.
2. (한 번 같으면 그 뒤로 같다) $\operatorname{Ker} N^k = \operatorname{Ker} N^{k+1}$이면 $j \ge k$인 모든 $j$에서 $\operatorname{Ker} N^j = \operatorname{Ker} N^k$이다. $\operatorname{Ran} N^k = \operatorname{Ran} N^{k+1}$이면 $j \ge k$인 모든 $j$에서 $\operatorname{Ran} N^j = \operatorname{Ran} N^k$이다.
3. (달라질 때마다 차원이 는다) $V$가 유한차원이고 $\operatorname{Ker} N^k \ne \operatorname{Ker} N^{k+1}$이라 하자. 그러면 $0 \le j \le k$인 모든 $j$에서 $\operatorname{Ker} N^j \ne \operatorname{Ker} N^{j+1}$이고 $\dim \operatorname{Ker} N^j + 1 \le \dim \operatorname{Ker} N^{j+1}$이며, $\dim \operatorname{Ker} N^{k+1} \ge k + 1$이다.
4. (차원에서 멈춘다) $V$가 유한차원이고 $\dim V = n$이라 하자. 모든 $k$에서 $\dim \operatorname{Ker} N^k + \dim \operatorname{Ran} N^k = n$이다. $k \ge n$이면 $\operatorname{Ker} N^k = \operatorname{Ker} N^n$이고 $\operatorname{Ran} N^k = \operatorname{Ran} N^n$이다.
5. (어떤 거듭제곱이 0 으로 보내는 벡터) $V$가 유한차원이고 $\dim V = n$이라 하자. 모든 $k$에서 $\operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n$이다. 또 $v \in V$에 대하여, $v \in \operatorname{Ker} N^n$인 것은 정확히 $N^k v = 0_V$인 자연수 $k$가 있을 때이다.
6. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이라 하자. $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)의 것이다. 선형사상과 행렬의 거듭제곱의 (5)의 (i)에 의해 $(T_A)^k = T_{A^k}$이므로 $\operatorname{Ker} (T_A)^k = \{x \in \mathbb{R}^n : A^k x = 0\}$이고 $\operatorname{Ran} (T_A)^k = \{A^k x : x \in \mathbb{R}^n\}$이다. 따라서 (1)–(5)를 $V = \mathbb{R}^n$, $N = T_A$에 쓰면 이 집합들에 대하여 같은 것이 성립한다. 특히 $k \ge n$이면 $\{x : A^k x = 0\} = \{x : A^n x = 0\}$이다.
:::

:::english
Let $V$ be a vector space and $N \in L(V, V)$. Powers $N^k$ are those of the entry on powers of linear maps and matrices, $\operatorname{Ker}$ and $\operatorname{Ran}$ are the kernel and range, and $N$-invariant subspaces are as defined in the entry on invariant subspaces of self-adjoint maps. Finite-dimensionality and dimension are those of the entries on dimension and on dimensions of subspaces. Below, $j$ and $k$ are nonnegative integers.

1. (Kernels grow and ranges shrink) $\operatorname{Ker} N^0 = \{0_V\}$ and $\operatorname{Ran} N^0 = V$. If $j \le k$, then $\operatorname{Ker} N^j \subseteq \operatorname{Ker} N^k$ and $\operatorname{Ran} N^k \subseteq \operatorname{Ran} N^j$. Moreover, $\operatorname{Ker} N^k$ and $\operatorname{Ran} N^k$ are $N$-invariant subspaces of $V$.
2. (Once equal, equal from then on) If $\operatorname{Ker} N^k = \operatorname{Ker} N^{k+1}$, then $\operatorname{Ker} N^j = \operatorname{Ker} N^k$ for all $j \ge k$. If $\operatorname{Ran} N^k = \operatorname{Ran} N^{k+1}$, then $\operatorname{Ran} N^j = \operatorname{Ran} N^k$ for all $j \ge k$.
3. (Each change raises the dimension) Suppose $V$ is finite-dimensional and $\operatorname{Ker} N^k \ne \operatorname{Ker} N^{k+1}$. Then for every $j$ with $0 \le j \le k$ we have $\operatorname{Ker} N^j \ne \operatorname{Ker} N^{j+1}$ and $\dim \operatorname{Ker} N^j + 1 \le \dim \operatorname{Ker} N^{j+1}$, and $\dim \operatorname{Ker} N^{k+1} \ge k + 1$.
4. (The chains stop by the dimension) Suppose $V$ is finite-dimensional with $\dim V = n$. For every $k$, $\dim \operatorname{Ker} N^k + \dim \operatorname{Ran} N^k = n$. If $k \ge n$, then $\operatorname{Ker} N^k = \operatorname{Ker} N^n$ and $\operatorname{Ran} N^k = \operatorname{Ran} N^n$.
5. (Vectors killed by some power) Suppose $V$ is finite-dimensional with $\dim V = n$. For every $k$, $\operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n$. Moreover, for $v \in V$, we have $v \in \operatorname{Ker} N^n$ exactly when there is a positive integer $k$ with $N^k v = 0_V$.
6. (Matrices) Let $n$ be a positive integer and $A$ an $n \times n$ matrix, and let $T_A$ be the map of item (2) of the entry on matrix–vector products. By item (5)(i) of the entry on powers, $(T_A)^k = T_{A^k}$, so $\operatorname{Ker} (T_A)^k = \{x \in \mathbb{R}^n : A^k x = 0\}$ and $\operatorname{Ran} (T_A)^k = \{A^k x : x \in \mathbb{R}^n\}$. Hence applying (1)–(5) to $V = \mathbb{R}^n$ and $N = T_A$ gives the same statements for these sets. In particular, if $k \ge n$, then $\{x : A^k x = 0\} = \{x : A^n x = 0\}$.
:::

## 직관

$N$을 한 번 더 걸 때마다 $0_V$로 가는 벡터는 늘 수만 있고 줄 수는 없습니다. $N^k$가 $0_V$로 보낸 벡터는 $N$을 한 번 더 걸어도 $0_V$에 머물기 때문입니다. 거꾸로 $N^{k+1}$의 값은 모두 $N^k$의 값에 $N$을 건 것이므로 상은 줄어들 수만 있습니다((1)).

층마다 계단이 하나씩 있는 건물을 올라가는 것에 비유할 수 있습니다. $k$번째 계단을 오른 뒤의 높이가 $\dim \operatorname{Ker} N^k$입니다. 어느 계단에서 한 번이라도 높이가 그대로이면 그 뒤의 계단도 모두 높이를 바꾸지 못합니다((2)). 그래서 높이가 바뀐 계단은 맨 처음부터 줄지어 있고, 높이가 바뀔 때마다 적어도 한 층씩 오르므로((3)) 높이가 $n$인 건물에서는 $n$번째 계단 뒤로 더 오를 수 없습니다((4)). 비유에서 "높이가 바뀐다"는 두 핵이 다르다는 것이고, "한 층 이상 오른다"는 진부분공간의 차원이 더 작다는 것([[dimension-of-subspace|부분공간의 차원]]의 (5))입니다. 높이가 그대로인 계단이 맨 처음부터 나올 수도 있습니다. $N$이 단사이면 $\operatorname{Ker} N^0 = \operatorname{Ker} N^1 = \{0_V\}$입니다.

(5)는 "어떤 거듭제곱이 $0_V$로 보내는 벡터"를 거듭제곱 하나, 곧 $N^n$의 핵으로 모을 수 있다는 것입니다. 지수를 따로 고를 필요 없이 언제나 $n$을 쓰면 됩니다. 이 사실이 이 단원에서 일반화된 고유공간을 정의하는 바탕입니다.

## 증명

:::idea
$N^{j+k} = N^j \circ N^k$에서 포함 관계가 나온다. 이웃한 두 핵이 같으면 그 등식에 $N^i$로 옮긴 벡터를 넣어 다음 두 핵도 같다는 것을 귀납으로 보인다. 유한차원에서는 핵이 달라질 때마다 차원이 $1$ 이상 늘므로, $n$번 넘게 달라질 수 없다.
:::

:::hint
$N^{k+i+1}v = 0_V$이면 $N^{k+1}(N^i v) = 0_V$입니다. 이웃한 두 핵이 같다는 가정을 벡터 $N^i v$에 쓰세요.
:::

:::hint
(4)는 $\operatorname{Ker} N^n \ne \operatorname{Ker} N^{n+1}$이라고 가정하고 (3)으로 $\dim \operatorname{Ker} N^{n+1}$을 아래에서 어림해 모순을 이끕니다. 상은 [[rank-nullity-theorem|계수–퇴화차수 정리]]로 차원을 맞춥니다.
:::

:::proof
아래에서 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]을 "거듭제곱"으로 줄여 쓰고, 그 진술에서 다음을 쓴다. $N^0 = i_V$(정의). (2)의 (i): $0$ 이상인 정수 $a$, $b$에 대하여 $N^a \circ N^b = N^{a+b} = N^b \circ N^a$이고 $N^{a+1} = N \circ N^a = N^a \circ N$. 선형사상은 $0_V$를 $0_V$로 보낸다([[linear-map|선형사상]]의 (T1)). 정수의 순서에 관한 사실 (Z1)은 [[prime-number|소수]]의, (Z5)–(Z7)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이다.

**(1).** $N^0 = i_V$이므로 $\operatorname{Ker} N^0 = \{v : v = 0_V\} = \{0_V\}$이고 $\operatorname{Ran} N^0 = \{v : v \in V\} = V$이다.

$j \le k$라 하자. $k - j$는 $0$ 이상인 정수이고((Z7)), 거듭제곱의 (2)의 (i)에 의해 $N^k = N^{k-j} \circ N^j = N^j \circ N^{k-j}$이다. $v \in \operatorname{Ker} N^j$이면 $N^k v = N^{k-j}(N^j v) = N^{k-j}0_V = 0_V$이므로 $v \in \operatorname{Ker} N^k$이다. $w \in \operatorname{Ran} N^k$이면 $w = N^k v$인 $v$가 있고 $w = N^j(N^{k-j}v)$이므로 $w \in \operatorname{Ran} N^j$이다([[kernel-and-range|핵과 상]]의 정의).

[[kernel-and-range|핵과 상]]의 (1)에 의해 $\operatorname{Ker} N^k$와 $\operatorname{Ran} N^k$는 $V$의 부분공간이다. $v \in \operatorname{Ker} N^k$이면 거듭제곱의 (2)의 (i)에 의해 $N^k(Nv) = N^{k+1}v = N(N^k v) = N0_V = 0_V$이므로 $Nv \in \operatorname{Ker} N^k$이다. $w = N^k v \in \operatorname{Ran} N^k$이면 $Nw = N(N^k v) = N^{k+1}v = N^k(Nv)$이므로 $Nw \in \operatorname{Ran} N^k$이다. 따라서 둘 다 $N$-불변이다.

**(2), 핵.** $\operatorname{Ker} N^k = \operatorname{Ker} N^{k+1}$이라 하자. $0$ 이상인 정수 $i$에 대한 명제 "$\operatorname{Ker} N^{k+i} = \operatorname{Ker} N^k$"를 [[mathematical-induction|수학적 귀납법]]으로 보인다. $i = 0$이면 당연하다. $\operatorname{Ker} N^{k+i} = \operatorname{Ker} N^k$라 하고 $v \in \operatorname{Ker} N^{k+i+1}$이라 하자. 거듭제곱의 (2)의 (i)에 의해 $N^{k+i+1} = N^{k+1} \circ N^i$이므로 $N^{k+1}(N^i v) = 0_V$, 곧 $N^i v \in \operatorname{Ker} N^{k+1}$이다. 가정에 의해 $N^i v \in \operatorname{Ker} N^k$이고, 다시 거듭제곱의 (2)의 (i)에 의해 $N^{k+i}v = N^k(N^i v) = 0_V$이다. 따라서 $v \in \operatorname{Ker} N^{k+i} = \operatorname{Ker} N^k$이고, $\operatorname{Ker} N^{k+i+1} \subseteq \operatorname{Ker} N^k$이다. 거꾸로 (1)에 의해 $\operatorname{Ker} N^k \subseteq \operatorname{Ker} N^{k+i+1}$이다. 따라서 $\operatorname{Ker} N^{k+i+1} = \operatorname{Ker} N^k$이다. $j \ge k$이면 $j = k + (j - k)$이고 $j - k$는 $0$ 이상인 정수이므로((Z7)) 결론이 나온다.

**(2), 상.** 먼저 $0$ 이상인 모든 정수 $m$에서
$$
\operatorname{Ran} N^{m+1} = \{Nw : w \in \operatorname{Ran} N^m\}
$$
임을 보인다. 이것을 (가)라 부른다. $y \in \operatorname{Ran} N^{m+1}$이면 $y = N^{m+1}v = N(N^m v)$인 $v$가 있고 $N^m v \in \operatorname{Ran} N^m$이다. 거꾸로 $w = N^m v \in \operatorname{Ran} N^m$이면 $Nw = N^{m+1}v \in \operatorname{Ran} N^{m+1}$이다.

$\operatorname{Ran} N^k = \operatorname{Ran} N^{k+1}$이라 하자. $0$ 이상인 정수 $i$에 대한 명제 "$\operatorname{Ran} N^{k+i+1} = \operatorname{Ran} N^{k+i}$"를 귀납으로 보인다. $i = 0$이면 가정이다. 이 명제가 $i$에서 성립하면 (가)를 $m = k + i + 1$과 $m = k + i$에 써서
$$
\begin{aligned}
&\operatorname{Ran} N^{k+i+2} \\
&\quad = \{Nw : w \in \operatorname{Ran} N^{k+i+1}\} \\
&\quad = \{Nw : w \in \operatorname{Ran} N^{k+i}\} \\
&\quad = \operatorname{Ran} N^{k+i+1}
\end{aligned}
$$
이다. 따라서 모든 $i$에서 $\operatorname{Ran} N^{k+i+1} = \operatorname{Ran} N^{k+i}$이다. 이제 $i$에 대한 귀납으로 모든 $i$에서 $\operatorname{Ran} N^{k+i} = \operatorname{Ran} N^k$이다. $i = 0$이면 당연하고, $\operatorname{Ran} N^{k+i} = \operatorname{Ran} N^k$이면 방금 보인 등식에 의해 $\operatorname{Ran} N^{k+i+1} = \operatorname{Ran} N^{k+i} = \operatorname{Ran} N^k$이다. $j \ge k$이면 $i = j - k$로 두면 된다.

**(3).** $V$가 유한차원이고 $\operatorname{Ker} N^k \ne \operatorname{Ker} N^{k+1}$이라 하자. $0 \le j \le k$라 하자. $\operatorname{Ker} N^j = \operatorname{Ker} N^{j+1}$이었다면 (2)에 의해 $k \ge j$와 $k + 1 \ge j$에서 $\operatorname{Ker} N^k = \operatorname{Ker} N^j = \operatorname{Ker} N^{k+1}$이 되어 가정과 어긋난다. 따라서 $\operatorname{Ker} N^j \ne \operatorname{Ker} N^{j+1}$이다. (1)에 의해 $\operatorname{Ker} N^j \subseteq \operatorname{Ker} N^{j+1}$이고, [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $\operatorname{Ker} N^{j+1}$은 유한차원이다. 같은 항목의 (5)에 의해 $\dim \operatorname{Ker} N^j \le \dim \operatorname{Ker} N^{j+1}$이고, 두 차원이 같았다면 두 핵이 같았을 것이므로 $\dim \operatorname{Ker} N^j < \dim \operatorname{Ker} N^{j+1}$이다((Z5)). 두 차원은 정수이므로 (Z1)에 의해 $\dim \operatorname{Ker} N^j + 1 \le \dim \operatorname{Ker} N^{j+1}$이다.

이제 $0 \le j \le k + 1$인 정수 $j$에 대하여 $\dim \operatorname{Ker} N^j \ge j$임을 $j$에 대한 귀납으로 보인다. $j = 0$이면 차원은 $0$ 이상이다. $j \le k$이고 $\dim \operatorname{Ker} N^j \ge j$이면 바로 위에서 보인 부등식과 (Z6), (Z7)에 의해 $\dim \operatorname{Ker} N^{j+1} \ge \dim \operatorname{Ker} N^j + 1 \ge j + 1$이다. 특히 $\dim \operatorname{Ker} N^{k+1} \ge k + 1$이다.

**(4).** $V$가 유한차원이고 $\dim V = n$이라 하자. [[rank-nullity-theorem|계수–퇴화차수 정리]]를 $N^k : V \to V$에 쓰면 $\dim \operatorname{Ker} N^k + \dim \operatorname{Ran} N^k = n$이다([[rank-and-nullity|계수와 퇴화차수]]의 정의).

$\operatorname{Ker} N^n \ne \operatorname{Ker} N^{n+1}$이었다면 (3)에 의해 $\dim \operatorname{Ker} N^{n+1} \ge n + 1 > n$이다. 그런데 부분공간의 차원의 (2)에 의해 $\dim \operatorname{Ker} N^{n+1} \le n$이므로 모순이다. 따라서 $\operatorname{Ker} N^n = \operatorname{Ker} N^{n+1}$이고, (2)에 의해 $k \ge n$인 모든 $k$에서 $\operatorname{Ker} N^k = \operatorname{Ker} N^n$이다. 이때 앞 문단의 등식에서 $\dim \operatorname{Ran} N^k = n - \dim \operatorname{Ker} N^k = n - \dim \operatorname{Ker} N^n = \dim \operatorname{Ran} N^n$이다. (1)에 의해 $\operatorname{Ran} N^k \subseteq \operatorname{Ran} N^n$이고 $\operatorname{Ran} N^n$은 유한차원이므로(부분공간의 차원의 (1)), 같은 항목의 (5)에 의해 $\operatorname{Ran} N^k = \operatorname{Ran} N^n$이다.

**(5).** $k$와 $n$은 정수이므로 (Z5)에 의해 $k \le n$이거나 $k > n$이다. $k \le n$이면 (1)에 의해 $\operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n$이고, $k > n$이면 (4)에 의해 $\operatorname{Ker} N^k = \operatorname{Ker} N^n$이다. 어느 경우에나 $\operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n$이다.

$v \in \operatorname{Ker} N^n$이면 (1)에 의해 $v \in \operatorname{Ker} N^{n+1}$이고, $n + 1$은 자연수이다((Z1), $n \ge 0$). 거꾸로 자연수 $k$에서 $N^k v = 0_V$이면 $v \in \operatorname{Ker} N^k \subseteq \operatorname{Ker} N^n$이다.

**(6).** 거듭제곱의 (5)의 (i)에 의해 $(T_A)^k = T_{A^k}$이고, [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 모든 $x \in \mathbb{R}^n$에서 $T_{A^k}x = A^k x$이다. 따라서 두 집합의 등식이 나오고, 나머지는 (1)–(5)를 $T_A$에 쓴 것이다. $\mathbb{R}^n$은 유한차원이고 차원이 $n$이다([[dimension|유한차원과 차원]]의 (4)). $\blacksquare$
:::

## 예시와 반례

:::example[핵의 사슬이 차원보다 먼저 멈추는 3 × 3 행렬]
$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}
$$
을 생각합시다. 성분마다 곱해 보면
$$
\begin{aligned}
A^2 &= \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}, \\
A^3 &= A^2 A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. $Ax = (x_1 + x_2,\ x_3,\ 0)$이므로 $\{x : Ax = 0\} = \operatorname{span}((1, -1, 0))$이고, $A^2 x = (x_1 + x_2 + x_3,\ 0,\ 0)$이므로 $\{x : A^2 x = 0\}$은 평면 $x_1 + x_2 + x_3 = 0$입니다. $A^3 = A^2$이므로 $\{x : A^3 x = 0\}$도 같은 평면이고, (2)에 의해 지수가 $2$ 이상이면 모두 이 평면입니다. 핵의 차원은 지수 $0, 1, 2, 3$에서 $0, 1, 2, 2$입니다.

[[kernel-and-range|핵과 상]]의 (2)에 의해 상은 [[standard-basis|표준기저]]의 상, 곧 열들이 생성하는 부분공간이므로 $\{Ax\} = \operatorname{span}(e_1, e_2)$, $\{A^2 x\} = \operatorname{span}(e_1)$, $\{A^3 x\} = \operatorname{span}(e_1)$이고, 차원은 $3, 2, 1, 1$입니다. 지수마다 두 차원의 합이 $3$인 것이 (4)의 등식입니다. 핵의 사슬은 지수 $2$에서 멈추어, (4)가 말하는 지수 $3$보다 먼저 멈춥니다. 상은 $\{0\}$이 아닌 $\operatorname{span}(e_1)$에서 멈추고, 실제로 $Ae_1 = e_1$입니다.
:::

:::counterexample[지수 n − 1 에서는 아직 멈추지 않는 2 × 2 행렬]
(4)의 지수 $n$을 $n - 1$로 줄이면 거짓이 될 수 있습니다.
$$
B = \begin{pmatrix} 2 & -4 \\ 1 & -2 \end{pmatrix}
$$
이면 $B^2$의 성분은 $2 \cdot 2 + (-4) \cdot 1 = 0$, $2 \cdot (-4) + (-4)(-2) = 0$, $1 \cdot 2 + (-2) \cdot 1 = 0$, $1 \cdot (-4) + (-2)(-2) = 0$이므로 $B^2$은 영행렬입니다. $\{x : Bx = 0\}$은 $2x_1 - 4x_2 = 0$, 곧 $\operatorname{span}((2, 1))$이고 $\{x : B^2 x = 0\} = \mathbb{R}^2$입니다. $n = 2$에서 지수 $n - 1 = 1$의 핵과 지수 $2$의 핵이 다르므로 "$k \ge n - 1$이면 같다"는 이 $B$에서 성립하지 않습니다. 차원은 $0, 1, 2$로 지수마다 하나씩 늘어, (3)의 하계 $\dim \operatorname{Ker} N^{k+1} \ge k + 1$이 등호로 이루어집니다.
:::

## 확인 질문

:::check[dim V = 4 이고 dim Ker N = dim Ker N² = 2 이면 N⁷ 의 상의 차원은 얼마인가?]
두 핵은 $\operatorname{Ker} N \subseteq \operatorname{Ker} N^2$이고((1)) 차원이 같으므로 같습니다([[dimension-of-subspace|부분공간의 차원]]의 (5)). (2)에 의해 $\operatorname{Ker} N^7 = \operatorname{Ker} N$이고, (4)의 등식에 의해 $\dim \operatorname{Ran} N^7 = 4 - 2 = 2$입니다.
:::

:::check[dim V = n 이고 N 의 n + 1 제곱이 영사상이면 N 의 n 제곱도 영사상인가?]
그렇습니다. $N^{n+1}$이 영사상이면 $\operatorname{Ker} N^{n+1} = V$이고, (4)에 의해 $\operatorname{Ker} N^n = \operatorname{Ker} N^{n+1} = V$이므로 $N^n$은 모든 벡터를 $0_V$로 보냅니다. $n = 0$이면 [[dimension|유한차원과 차원]]의 (3)에 의해 $V = \{0_V\}$이고, $N^0 = i_V$도 영사상이므로 이 경우에도 맞습니다.
:::
