---
title: 볼록집합
title_en: Convex Set
aliases: [볼록, 선분, 볼록 결합, convex, line segment, convex combination]
kind: definition
field: real-analysis
msc: ["52A20", "26B99"]
level: undergrad
summary: 벡터공간의 부분집합이 볼록이라는 것은 그 집합의 두 점을 잇는 선분이 늘 그 집합 안에 있다는 것이다. 부분공간, 볼록집합들의 교집합, 선형사상과 평행이동에 의한 상은 볼록이고, ℝⁿ 의 열린 공과 닫힌 공은 볼록이다. ℝ 의 볼록집합은 공집합, 한 점 집합, 구간이고, ℝⁿ 의 볼록집합은 연결이다.
requires: [set, subset, function, image-and-preimage, family-of-sets, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, real-function-space, vector-space, vector-space-basic-properties, subspace, linear-combination-and-span, linear-map, standard-basis, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, connected-space, connected-subsets-of-reals, continuous-image-of-connected, union-of-connected-sets, euclidean-metric-on-rn, continuity-of-maps-into-rn]
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.1절 8.1.4소절 Convexity, 정의와 그 뒤 문단, Proposition 8.1.20, Example 8.1.21, Proposition 8.1.23, Proposition 8.1.25 (pp.16–18); 8.1.5소절 연습문제 8.1.1, 8.1.13, 8.1.17 (pp.18–19)"
    checked: original
    note: "출처(p.16)는 벡터공간의 부분집합 U 가 볼록이라는 것을 U 의 두 점 x, y 와 t ∈ [0, 1] 에 대해 볼록 결합 (1 − t)x + ty 가 U 에 드는 것으로 정의하고 이 선분을 [x, y] 로 쓴다. 이 사이트는 닫힌구간과 같은 글자를 피하려고 선분에 기호를 두지 않고 'x 와 y 를 잇는 선분'이라고 말로 쓴다. (2)의 (i)은 출처 Example 8.1.21(p.17: 부분공간은 볼록)이고, (2)의 (ii)는 Proposition 8.1.23(p.17: 볼록집합들의 임의의 모임의 교집합은 볼록)을 집합족 꼴로 적은 것이다(이 사이트는 첨수가 붙은 모임 대신 위상수학 입문의 집합족을 쓴다). (2)의 (iii)의 선형상은 Proposition 8.1.25(p.18)이다. (3)의 열린 공은 Proposition 8.1.20(p.16)이고 출처는 증명을 연습문제 8.1.1(p.18)로 둔다. (4)는 출처의 문장 'In ℝ, convex sets are precisely the intervals, which are also precisely the connected sets'(p.16)를 이 사이트의 구간의 정의(서로 다른 두 원소를 갖는다)에 맞춰 공집합과 한 점 집합까지 넣어 진술한 것이다. (5)는 출처 연습문제 8.1.17(p.19: ℝⁿ 의 볼록집합은 연결이다)이다. 반례 '서로 떨어진 두 열린 공의 합집합'은 출처 연습문제 8.1.13(p.19: 볼록집합의 합집합이 볼록이 아닐 수 있음을 예로 보여라)과 같은 발상이고, 그 반례에서 e₁ 과 −e₁ 의 가운데 점 0 이 집합에 들지 않는 것은 출처가 p.16 에서 ℝ² − {0} 의 점 x 와 y = −x 의 가운데 점이 0 이라는 것으로 볼록이 아님을 보이는 것과 같은 발상이다. 출처는 p.16 에서 ℝ² − {0} 을 연결이지만 볼록이 아닌 예로 들고, 반례 '두 좌표축의 합집합'은 같은 결론을 다른 집합으로 보인 것이다. 확인 질문 '$\\mathbb{R}^2$에서 $B(0_{\\mathbb{R}^2}, 1)$과 $\\{x \\in \\mathbb{R}^2 : 0 < x_2\\}$의 교집합은 볼록인가?'는 출처 Proposition 8.1.20(공은 볼록)과 Proposition 8.1.23(볼록집합의 교집합은 볼록)을 함께 쓰는 것과 같은 발상이다."
  - ref: fuglede-basic-topology
    loc: "Connectedness 절의 Paths and path-connectedness 소절, ℝⁿ 의 직선 경로의 예와 볼록 부분집합의 예 (content/connectedness.tex:163–178)"
    checked: original
    note: "출처(connectedness.tex:170–178)는 ℝⁿ 의 부분집합이 볼록이라는 것을 직선 경로 γ(t) = (1 − t)x + ty 의 상이 그 집합에 드는 것으로 정의하고, 볼록 부분집합은 경로연결이고 따라서 연결이라고 적으며, 위쪽 반평면과 공 B(x, r) 을 볼록의 예로 든다. (5)의 증명은 경로연결을 거치지 않고, 한 점에서 나가는 선분들이 연결이고 모두 그 점을 지난다는 것으로 바로 연결을 보인다. 예시 '반공간과 한 성분을 고정한 집합'의 반공간은 출처의 위쪽 반평면 예와 같은 대상이다. 확인 질문 '$\\mathbb{R}^2$에서 $B(0_{\\mathbb{R}^2}, 1)$과 $\\{x \\in \\mathbb{R}^2 : 0 < x_2\\}$의 교집합은 볼록인가?'의 두 집합은 출처가 드는 볼록의 두 예(공과, n = 2 인 위쪽 반평면)와 같은 대상이다."
  - ref: trench-real-analysis
    loc: "5.1 Structure of ℝⁿ, 소절 Line Segments in ℝⁿ, Example 5.1.5, Definition 5.1.10, trench_real_analysis.tex:20455–20556; 연습문제 5.1.9, tex:21269–21280"
    checked: original
    note: "출처는 ℝ³ 의 두 점 X₀ 에서 X₁ 로 가는 선분을 X = tX₁ + (1 − t)X₀ 에서 0 ≤ t ≤ 1 인 점 전체로 적고(tex:20482–20492), Definition 5.1.10(tex:20536–20554)에서 ℝⁿ 의 선분을 같은 꼴로 정의한다. 연습문제 5.1.9 는 주어진 두 점을 잇는 선분의 식을 구하게 한다. 예시 'ℝ² 의 두 점을 잇는 선분'은 그 연습문제, 그리고 Example 5.1.5(tex:20494–20532: ℝ³ 의 직선 위의 두 점을 잇는 선분을 식으로 적는다)와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(상자와 공의 포함 B(0,r) ⊆ Q_n(r) ⊆ C(0,nr) 경계, 선택 없는 하이네–보렐). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$V$는 [[vector-space|벡터공간]]이다. $\mathbb{R}$은 [[real-function-space|실숫값 함수의 공간]]의 (2)에 의해 벡터공간이고, $n$이 자연수이면 $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이고, 연결 부분집합은 [[connected-space|연결공간]]의 것이며, 구간은 [[interval]]의 것이다.

**선분과 볼록집합.** $x, y \in V$이면 $\{(1 - t)x + ty : t \in \mathbb{R},\ 0 \le t \le 1\}$, 곧 $0 \le t \le 1$인 실수 $t$에 대하여 $(1 - t)x + ty$의 꼴인 $V$의 원소 전체의 집합을 **$x$와 $y$를 잇는 선분**(line segment)이라 한다. $(1 - t)x + ty$를 $x$와 $y$의 **볼록 결합**(convex combination)이라 한다. $C \subseteq V$가 **볼록**(convex)인 것은 정확히 $C$의 모든 원소 $x$, $y$와 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)x + ty \in C$일 때, 곧 $C$의 두 점을 잇는 선분이 늘 $C$에 들 때이다. 볼록인 부분집합을 **볼록집합**(convex set)이라 한다.

다음이 성립한다.

1. (선분의 끝점) $x, y \in V$이면 $t = 0$일 때 $(1 - t)x + ty = x$이고 $t = 1$일 때 $y$이다. 따라서 $x$와 $y$는 $x$와 $y$를 잇는 선분에 든다. $x$와 $x$를 잇는 선분은 $\{x\}$이다.
2. (볼록집합의 예와 연산)
   - (i) $\emptyset$, 한 점 집합 $\{x\}$($x \in V$), $V$ 자신, $V$의 모든 [[subspace|부분공간]]은 볼록이다.
   - (ii) $\mathcal{C}$가 $V$의 집합족([[family-of-sets]])이고 그 원소가 모두 볼록이면, $V$의 집합족으로 본 교집합 $\bigcap \mathcal{C}$는 볼록이다. 특히 볼록집합 두 개의 교집합은 볼록이다.
   - (iii) $W$가 벡터공간이고 $T : V \to W$가 [[linear-map|선형사상]]이며 $C \subseteq V$가 볼록이면 상 $T(C)$는 $W$의 볼록집합이다. 또 $D \subseteq W$가 볼록이면 역상 $T^{-1}(D)$는 $V$의 볼록집합이다.
   - (iv) $C \subseteq V$가 볼록이고 $a \in V$이면 $\{c + a : c \in C\}$는 볼록이다.
3. ($\mathbb{R}^n$의 공) $n$이 자연수이고 $p \in \mathbb{R}^n$, $r > 0$이면 $B(p, r)$와 $C(p, r)$는 $\mathbb{R}^n$의 볼록집합이다.
4. ($\mathbb{R}$의 볼록집합) $S \subseteq \mathbb{R}$에 대하여 다음 넷은 서로 같은 말이다.
   - (a) $S$는 벡터공간 $\mathbb{R}$의 볼록집합이다.
   - (b) $x$, $z$가 $S$의 원소이고 $y$가 실수이며 $x < y < z$이면 $y \in S$이다.
   - (c) $S = \emptyset$이거나, 어떤 실수 $p$에 대하여 $S = \{p\}$이거나, $S$가 구간이다.
   - (d) $S$는 보통 위상의 $\mathbb{R}$의 연결 부분집합이다.
5. (볼록이면 연결) $n$이 자연수이고 $C$가 $\mathbb{R}^n$의 볼록집합이면 $C$는 $\mathbb{R}^n$의 연결 부분집합이다.
:::

:::english
$V$ is a vector space. $\mathbb{R}$ is a vector space by (2) of the entry on spaces of real-valued functions, and for a natural number $n$, $\mathbb{R}^n$ carries the euclidean metric and its metric topology. Open balls $B(p, r)$ and closed balls $C(p, r)$ are as in the entry on open balls, connected subsets are as in the entry on connected spaces, and intervals are as in the entry on intervals.

**Line segments and convex sets.** For $x, y \in V$, the set $\{(1 - t)x + ty : t \in \mathbb{R},\ 0 \le t \le 1\}$, that is, the set of all elements of $V$ of the form $(1 - t)x + ty$ for a real number $t$ with $0 \le t \le 1$, is called the **line segment joining $x$ and $y$**. The vector $(1 - t)x + ty$ is called a **convex combination** of $x$ and $y$. A subset $C \subseteq V$ is **convex** exactly when $(1 - t)x + ty \in C$ for all elements $x$, $y$ of $C$ and all real $t$ with $0 \le t \le 1$, that is, when the line segment joining any two points of $C$ lies in $C$. A convex subset is called a **convex set**.

The following hold.

1. (Endpoints of a segment) If $x, y \in V$, then $(1 - t)x + ty = x$ for $t = 0$ and $= y$ for $t = 1$. Hence $x$ and $y$ lie on the line segment joining $x$ and $y$. The line segment joining $x$ and $x$ is $\{x\}$.
2. (Examples of and operations on convex sets)
   - (i) $\emptyset$, a one-point set $\{x\}$ ($x \in V$), $V$ itself and every subspace of $V$ are convex.
   - (ii) If $\mathcal{C}$ is a family of subsets of $V$ all of whose members are convex, then the intersection $\bigcap \mathcal{C}$, taken as a family of subsets of $V$, is convex. In particular, the intersection of two convex sets is convex.
   - (iii) If $W$ is a vector space, $T : V \to W$ is a linear map and $C \subseteq V$ is convex, then the image $T(C)$ is a convex subset of $W$. If $D \subseteq W$ is convex, then the preimage $T^{-1}(D)$ is a convex subset of $V$.
   - (iv) If $C \subseteq V$ is convex and $a \in V$, then $\{c + a : c \in C\}$ is convex.
3. (Balls in $\mathbb{R}^n$) If $n$ is a natural number, $p \in \mathbb{R}^n$ and $r > 0$, then $B(p, r)$ and $C(p, r)$ are convex subsets of $\mathbb{R}^n$.
4. (Convex subsets of $\mathbb{R}$) For $S \subseteq \mathbb{R}$ the following four statements are equivalent.
   - (a) $S$ is a convex subset of the vector space $\mathbb{R}$.
   - (b) If $x$, $z$ are elements of $S$, $y$ is a real number and $x < y < z$, then $y \in S$.
   - (c) $S = \emptyset$, or $S = \{p\}$ for some real number $p$, or $S$ is an interval.
   - (d) $S$ is a connected subset of $\mathbb{R}$ with the standard topology.
5. (Convex implies connected) If $n$ is a natural number and $C$ is a convex subset of $\mathbb{R}^n$, then $C$ is a connected subset of $\mathbb{R}^n$.
:::

## 직관

방 안의 두 지점 사이에 실을 팽팽하게 당겼을 때 실 전체가 방 안에 있으면, 그 방은 그 두 지점에서 "움푹 들어간 곳"이 없습니다. 어느 두 지점을 골라도 그렇다는 것이 볼록입니다. 실이 선분이고, 실 위의 점 하나가 $0 \le t \le 1$인 $t$ 하나에 대한 $(1 - t)x + ty$입니다. $t$가 $0$에서 $1$로 가면 이 점은 $x$에서 출발해 $y$에 닿습니다.

뒤 단원에서 볼록을 쓰는 곳은 주로 평균값 부등식입니다. 두 점 사이의 함숫값의 차를 어림할 때 두 점을 잇는 선분 위에서 한 변수 함수로 줄여 생각하는데, 그러려면 선분 전체가 함수의 정의역 안에 있어야 합니다. 열린 공은 볼록이므로((3)) 열린집합의 점마다 그 점 둘레의 작은 공 안에서는 늘 이렇게 할 수 있습니다.

$\mathbb{R}$에서는 볼록, 사이의 점을 모두 가짐, 연결이 모두 같은 말입니다((4)). $\mathbb{R}^2$에서는 그렇지 않습니다. (5)에 의해 볼록이면 연결이지만, 아래 반례의 두 좌표축의 합집합은 연결이면서 볼록이 아닙니다.

## 성질의 증명

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, 벡터의 계산은 [[vector-space|벡터공간]]의 공리와 [[vector-space-basic-properties|벡터공간의 기본 성질]]의 (B…)로 한다. 실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 (K…)이다.

**(1).** $t = 0$이면 $(1 - 0)x + 0y = 1x + 0_V = x$이고((B3)), $t = 1$이면 $0x + 1y = y$이다. $0 \le 0 \le 1$, $0 \le 1 \le 1$이므로 $x$와 $y$는 선분에 든다. $x$와 $x$를 잇는 선분의 점은 $(1 - t)x + tx = ((1 - t) + t)x = 1x = x$이다(벡터공간의 분배 법칙).

**(2)의 (i).** $\emptyset$에는 따질 두 점이 없다. $\{x\}$는 (1)의 마지막 문장에 의해 볼록이다. $V$는 덧셈과 스칼라배에 닫혀 있으므로 볼록이다. $W$가 부분공간이면 [[subspace|부분공간]]의 정의에 의해 $W$는 스칼라배와 덧셈에 닫혀 있으므로 $x, y \in W$이면 $(1 - t)x \in W$, $ty \in W$이고 그 합도 $W$에 든다.

**(2)의 (ii).** $x, y \in \bigcap \mathcal{C}$이고 $0 \le t \le 1$이라 하자. $z = (1 - t)x + ty$는 $V$의 원소이다. $A \in \mathcal{C}$이면 [[family-of-sets]]의 교집합의 정의에 의해 $x, y \in A$이고, $A$가 볼록이므로 $z \in A$이다. 따라서 $z \in \bigcap \mathcal{C}$이다. ($\mathcal{C} = \emptyset$이면 $\bigcap \mathcal{C} = V$이고 이것도 볼록이다.) 둘째 문장은 $\mathcal{C} = \{C_1, C_2\}$로 둔 것이다.

**(2)의 (iii).** $p, q \in T(C)$이고 $0 \le t \le 1$이라 하자. [[image-and-preimage|상과 역상]]의 상의 정의에 의해 $Tu = p$, $Tv = q$인 $u, v \in C$가 있다. $C$가 볼록이므로 $(1 - t)u + tv \in C$이고, $T$가 선형이므로 $T((1 - t)u + tv) = (1 - t)p + tq$이다. 따라서 $(1 - t)p + tq \in T(C)$이다. 역상은 $x, y \in T^{-1}(D)$이면 $Tx, Ty \in D$이고 $T((1 - t)x + ty) = (1 - t)Tx + tTy \in D$이므로 $(1 - t)x + ty \in T^{-1}(D)$이다.

**(2)의 (iv).** $c, c' \in C$이고 $0 \le t \le 1$이면 벡터공간의 계산으로 $(1 - t)(c + a) + t(c' + a) = ((1 - t)c + tc') + ((1 - t) + t)a = ((1 - t)c + tc') + a$이고, $(1 - t)c + tc' \in C$이다.

**(3).** $x, y \in \mathbb{R}^n$이고 $0 \le t \le 1$이면 $p = (1 - t)p + tp$이므로 $(1 - t)x + ty - p = (1 - t)(x - p) + t(y - p)$이다((B11)과 벡터공간의 계산). $0 \le 1 - t$, $0 \le t$이므로 [[absolute-value|절댓값]]의 (1)에 의해 $|1 - t| = 1 - t$, $|t| = t$이고, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)과 [[norm-in-inner-product-space|노름]]의 (3)에 의해
$$
\begin{aligned}
&\lVert (1 - t)x + ty - p \rVert \\
&\quad \le (1 - t)\lVert x - p \rVert + t \lVert y - p \rVert
\end{aligned}
$$
이다. $x, y \in C(p, r)$이면 순서 (4)의 (iii)과 (2)의 (iii)에 의해 오른쪽은 $(1 - t)r + tr = r$ 이하이다. $x, y \in B(p, r)$이고 $0 < t$이면 $t\lVert y - p \rVert < tr$이고($t > 0$, 순서 (4)의 (i)) $(1 - t)\lVert x - p \rVert \le (1 - t)r$이므로 순서 (2)의 (iv)에 의해 오른쪽은 $r$보다 작다. $t = 0$이면 왼쪽은 $\lVert x - p \rVert < r$이다. [[euclidean-metric-on-rn|유클리드 거리]]의 정의 $d(z, p) = \lVert z - p \rVert$로 읽으면 두 공은 볼록이다.

**(4).** (a)에서 (b): $x, z \in S$, $x < y < z$이면 $z - x > 0$이고 $t = (y - x)(z - x)^{-1}$은 순서 (3)의 (i), (6)의 (i), (4)의 (i)에 의해 $0 < t$이고, $y - x < z - x$에서 순서 (6)의 (iv)에 의해 $t < 1$이다. $(1 - t)x + tz = x + t(z - x) = x + (y - x) = y$이므로 (a)에 의해 $y \in S$이다.

(b)에서 (a): $x, z \in S$, $0 \le t \le 1$, $y = (1 - t)x + tz$라 하자. 순서 (1)의 (iii)에 의해 $x = z$이거나 $x < z$이거나 $z < x$이다. $x = z$이면 $y = x \in S$이다. $x < z$이면 $y - x = t(z - x)$이고 $0 \le t \le 1$, $0 < z - x$에서 순서 (4)의 (iii)에 의해 $0 \le y - x \le z - x$, 곧 $x \le y \le z$이다. $y = x$이거나 $y = z$이면 $y \in S$이고, 아니면 $x < y < z$이므로 (b)에 의해 $y \in S$이다. $z < x$이면 $y = (1 - s)z + sx$ ($s = 1 - t$, $0 \le s \le 1$)이므로 $x$와 $z$의 자리를 바꾸어 같은 논증을 한다.

(b)는 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 "사이의 점을 모두 갖는다"와 같은 조건이므로, 그 항목의 (1)에 의해 (b)와 (d)는 같은 말이고 (2)에 의해 (d)와 (c)는 같은 말이다.

**(5).** $C = \emptyset$이면 [[connected-space|연결공간]]의 (5)의 (i)에 의해 연결이다. $C \ne \emptyset$이면 점 $p \in C$ 하나를 잡는다. $x \in C$마다 $t$에서의 값이 $p + t(x - p)$인 함수 $g_x : \mathbb{R} \to \mathbb{R}^n$은 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (ii)에 의해 연속이다. 닫힌구간 $[0, 1]$은 [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 $\mathbb{R}$의 연결 부분집합이므로, [[continuous-image-of-connected|연결집합의 연속 상]]의 (2)에 의해 $S(x) = g_x([0, 1])$은 $\mathbb{R}^n$의 연결 부분집합이다. $p + t(x - p) = (1 - t)p + tx$이므로 $S(x)$는 $p$와 $x$를 잇는 선분이고, $C$가 볼록이므로 $S(x) \subseteq C$이며, (1)에 의해 $p \in S(x)$, $x \in S(x)$이다.

[[family-of-sets]]의 식으로 정한 집합족 $\mathcal{S} = \{S(x) : x \in C\}$를 생각하자. 각 $S(x) \subseteq C$이므로 $\bigcup \mathcal{S} \subseteq C$이고, $x \in S(x)$이므로 $C \subseteq \bigcup \mathcal{S}$이다. 곧 $\bigcup \mathcal{S} = C$이다. $\mathcal{S}$의 원소는 모두 연결 부분집합이고 모두 $p$를 원소로 가지므로 [[union-of-connected-sets|연결집합의 합집합]]의 (1)에 의해 $C$는 연결 부분집합이다.
:::

## 예시와 반례

:::example[반공간과 한 성분을 고정한 집합]
$\mathbb{R}^n$에서 $H = \{x \in \mathbb{R}^n : 0 < x_n\}$과 $L = \{x \in \mathbb{R}^n : x_1 = 3\}$은 볼록입니다. $x, y \in H$이고 $0 \le t \le 1$이면 $((1 - t)x + ty)_n = (1 - t)x_n + ty_n$이고, $1 - t$와 $t$는 $0$ 이상이며 둘 가운데 적어도 하나는 양수이므로($1 - t + t = 1$) 이 수는 양수입니다. $x, y \in L$이면 첫째 성분은 $(1 - t)3 + t \cdot 3 = 3$입니다. $L$은 $3e_1$을 지나지만 $0_{\mathbb{R}^n}$을 지나지 않으므로 부분공간은 아닙니다.
:::

:::example[ℝ² 의 두 점을 잇는 선분]
$\mathbb{R}^2$의 $x = (0, 2)$와 $y = (4, 0)$을 잇는 선분의 점은 $(1 - t)x + ty = (4t, 2 - 2t)$ ($0 \le t \le 1$)입니다. $t = \tfrac{1}{2}$이면 가운데 점 $(2, 1)$이고, 이 선분의 모든 점은 $4t + 2(2 - 2t) = 4$를 만족하므로 직선 $\{z : z_1 + 2z_2 = 4\}$ 위에 있습니다.
:::

:::counterexample[서로 떨어진 두 열린 공의 합집합]
$\mathbb{R}^2$에서 $U = B(e_1, \tfrac{1}{2}) \cup B(-e_1, \tfrac{1}{2})$는 볼록이 아닙니다. $e_1$과 $-e_1$은 $U$에 들지만 $t = \tfrac{1}{2}$인 볼록 결합은 $\tfrac{1}{2}e_1 + \tfrac{1}{2}(-e_1) = 0_{\mathbb{R}^2}$이고, [[euclidean-metric-on-rn|유클리드 거리]]의 (2)에 의해 $d(0_{\mathbb{R}^2}, e_1) = d(0_{\mathbb{R}^2}, -e_1) = 1$이므로 $0_{\mathbb{R}^2} \notin U$입니다. 두 공은 (3)에 의해 볼록이므로, 볼록집합 두 개의 합집합은 볼록이 아닐 수 있습니다.
:::

:::counterexample[두 좌표축의 합집합]
$\mathbb{R}^2$에서 $A_1 = \{te_1 : t \in \mathbb{R}\}$과 $A_2 = \{te_2 : t \in \mathbb{R}\}$은 [[linear-combination-and-span|생성]]으로 얻은 부분공간 $\operatorname{span}(e_1)$, $\operatorname{span}(e_2)$이므로 (2)의 (i)에 의해 볼록이고, (5)에 의해 연결입니다. 둘 다 $0_{\mathbb{R}^2}$을 원소로 가지므로 [[union-of-connected-sets|연결집합의 합집합]]의 (2)에 의해 $A_1 \cup A_2$는 연결입니다. 그러나 $e_1, e_2 \in A_1 \cup A_2$이고 $t = \tfrac{1}{2}$인 볼록 결합 $(\tfrac{1}{2}, \tfrac{1}{2})$은 두 성분이 모두 $0$이 아니어서 어느 축에도 들지 않습니다($te_1$의 둘째 성분과 $te_2$의 첫째 성분은 $0$). 그래서 $A_1 \cup A_2$는 볼록이 아니고, (5)를 거꾸로 읽을 수 없습니다.
:::

## 확인 질문

:::check[$C \subseteq V$가 볼록이고 $x, y \in C$이면 $\tfrac{2}{3}x + \tfrac{1}{3}y$는 $C$에 드는가?]
듭니다. $t = \tfrac{1}{3}$이면 $0 \le t \le 1$이고 $(1 - t)x + ty = \tfrac{2}{3}x + \tfrac{1}{3}y$이므로 볼록의 정의에 의해 $C$에 듭니다.
:::

:::check[$\mathbb{R}^2$에서 $B(0_{\mathbb{R}^2}, 1)$과 $\{x \in \mathbb{R}^2 : 0 < x_2\}$의 교집합은 볼록인가?]
볼록입니다. 앞의 집합은 (3)에 의해, 뒤의 집합은 예시 '반공간과 한 성분을 고정한 집합'의 $H$($n = 2$)와 같은 이유로 볼록이고, (2)의 (ii)에 의해 두 볼록집합의 교집합은 볼록입니다.
:::
