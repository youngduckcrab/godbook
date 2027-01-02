---
title: 조르당–브라우어 분리 정리 (연속인 경우)
title_en: The Jordan–Brouwer Separation Theorem (Topological Version)
aliases: [조르당-브라우어 분리 정리, 위상적 조르당–브라우어 정리, 구면과 위상동형인 집합의 여집합, Jordan-Brouwer separation theorem, topological Jordan-Brouwer theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57N65"]
level: grad
summary: n차원 구면 안에서 n-1차원 구면과 위상동형인 부분집합의 여집합은 정확히 두 성분으로 나뉘고, 두 성분의 경계는 모두 그 부분집합이며, 각 성분의 축약 호몰로지는 영가군이라는 것을 매끄러움 없이 증명한다. 유클리드 공간에서는 차원이 2 이상이면 한 성분만 유계이다.
requires: [module, singular-homology, unit-sphere-in-rn, homeomorphism, complements-of-balls-and-spheres, singular-homology-and-path-components, path-component, connected-component, locally-path-connected-space, boundary, relative-singular-homology, local-homology-and-dimension, jordan-curve-theorem, jordan-brouwer-separation-theorem]
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications, Theorem 38.4–Example 38.5, p. 112"
    checked: original
    note: "출처는 알렉산더 쌍대성에서, 모든 n 에서 여집합의 0차 축약 호몰로지가 성분의 개수보다 하나 적은 생성원을 갖는 자유군이라는 것을 적고, 평면 안의 원을 예로 들어 성분이 둘임을 얻는다. 이 항목은 모든 n 에서 여집합의 호몰로지를 직접 구해 성분의 개수를 얻는다."
  - ref: isabelle-hol-homology
    loc: "Invariance_of_Domain.thy:1149–1160"
    checked: original
    note: "출처에서 가까운 것은 위상동형인 두 닫힌집합의 여집합은 연결 성분의 개수가 같다는 정리이다. 이것을 표준 구면과 견주면 성분이 둘이라는 것이 나온다."
  - ref: chen-napkin
    loc: "Excision and relative homology 장, A few harder problems to think about 절, tex/homology/excision.tex:540–559"
    checked: original
    note: "(3)의 성분이 둘이라는 부분이 이 문제이다. 출처는 n 의 범위를 적지 않는데, n = 1 이면 (4)처럼 성분이 셋이므로 n ≥ 2 로 읽는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$은 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], $\tilde{H}_p(X; R)$는 [[singular-homology|특이 호몰로지]]의 것이다. 연결 성분은 [[connected-component|연결 성분]], 경로 성분은 [[path-component|경로 성분]], 경계 $\partial A$는 [[boundary|경계]]의 것이다. 여기서 $\partial A$는 사슬의 경계가 아니라 부분집합의 위상 경계이다.

다음이 성립한다.

1. (성분은 둘) $S \subseteq \mathbb{S}^n$이 $\mathbb{S}^{n-1}$과 [[homeomorphism|위상동형]]이면 $\mathbb{S}^n - S$의 연결 성분은 정확히 둘이다. 둘은 $\mathbb{S}^n$의 열린집합이고 경로연결이며, 모든 $p$에서 축약 호몰로지 $\tilde{H}_p(\,\cdot\,; R)$가 영가군이다.
2. (공통의 경계) (1)의 두 성분을 $U$, $V$라 하면 $\mathbb{S}^n$에서 $\partial U = \partial V = S$이다.
3. (유클리드 공간) $n \ge 2$이고 $S \subseteq \mathbb{R}^n$이 $\mathbb{S}^{n-1}$과 위상동형이면 $\mathbb{R}^n - S$의 연결 성분은 정확히 둘이고, 하나는 유계이고 하나는 유계가 아니다. 둘은 $\mathbb{R}^n$의 열린집합이고 경로연결이며 경계는 모두 $S$이다. 유계인 성분의 축약 호몰로지는 모든 차수에서 영가군이다. 유계가 아닌 성분의 $\tilde{H}_p$는 $p = n - 1$일 때 $R$와 동형이고 $p \ne n - 1$이면 영가군이다.
4. (차원이 1일 때) $n = 1$이면 $\mathbb{R}^1$에서 두 점을 뺀 여집합의 연결 성분은 셋이다.
:::

:::english
Let $R$ be a commutative ring with identity and $n \ge 1$ an integer. Here $\partial A$ denotes the topological boundary of a subset, not the boundary of a chain.

The following hold.

1. (Two components) If $S \subseteq \mathbb{S}^n$ is homeomorphic to $\mathbb{S}^{n-1}$, then $\mathbb{S}^n - S$ has exactly two connected components. Both are open in $\mathbb{S}^n$ and path-connected, and their reduced homology $\tilde{H}_p(\,\cdot\,; R)$ is zero for all $p$.
2. (Common boundary) If $U$ and $V$ are the two components in (1), then $\partial U = \partial V = S$ in $\mathbb{S}^n$.
3. (Euclidean space) If $n \ge 2$ and $S \subseteq \mathbb{R}^n$ is homeomorphic to $\mathbb{S}^{n-1}$, then $\mathbb{R}^n - S$ has exactly two connected components, one bounded and one unbounded. Both are open in $\mathbb{R}^n$ and path-connected, and both have boundary $S$. The reduced homology of the bounded component is zero in all degrees. For the unbounded component $\tilde{H}_p$ is isomorphic to $R$ for $p = n - 1$ and zero for $p \ne n - 1$.
4. (Dimension one) For $n = 1$, the complement of two points in $\mathbb{R}^1$ has three connected components.
:::

## 직관

평면의 단순 닫힌 곡선은 안과 밖을 가릅니다. [[jordan-curve-theorem|조르당 곡선 정리]]가 그 말이고, 이 항목은 모든 차원에서 같은 말을 합니다. 앞 강의의 [[jordan-brouwer-separation-theorem|매끄러운 초곡면의 조르당–브라우어 분리 정리]]는 아무 콤팩트 연결 초곡면이나 다루지만 매끄러움이 필요했습니다. 여기서는 구면과 위상동형인 것만 다루는 대신 매끄러움을 가정하지 않습니다.

성분이 둘이라는 것은 여집합의 $0$차 호몰로지에서 바로 나옵니다. 경계가 $S$ 전체라는 것은 다른 생각이 필요합니다. $S$에서 점 $x$ 둘레의 작은 조각을 떼어 내면 남은 것은 공과 위상동형이고, 그 여집합은 연결되어 있습니다. 그러므로 $U$에서 $V$로 가는 경로가 그 작은 조각을 지나서 갈 수 있고, $U$와 $V$는 모두 $x$ 가까이까지 옵니다.

## 증명

:::idea
여집합의 호몰로지를 구한 앞 정리로 경로 성분의 수를 센다. (2)는 $S$에서 뚜껑 하나를 뺀 것이 공과 위상동형이라는 것을 쓴다. (3)은 입체사영으로 $\mathbb{S}^n$에 옮기고 점 하나를 뺀다.
:::

:::hint
$x \in S$이고 $N$이 $x$의 열린 근방이면 $S - N \subseteq D \subseteq S - \{x\}$이고 $D$가 정육면체와 위상동형이도록 $D$를 잡으십시오.
:::

:::hint
$U$ 안에서 출발한 경로가 처음으로 $S$에 닿는 점은 어디에 있습니까?
:::

:::proof
계수 $R$를 적지 않는다.

**(1).** [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (3)을 $k = n - 1$로 쓰면 $X = \mathbb{S}^n - S$는 공집합이 아니고 $\tilde{H}_0(X) \cong R$이며 $p \ne 0$이면 $\tilde{H}_p(X) = 0$이다. $S$는 콤팩트하므로 $X$는 열린집합이다.

*경로 성분의 수.* 이 수는 계수와 관계없으므로 잠시 $R = \mathbb{Q}$로 둔다. $0 \to \tilde{H}_0(X) \to H_0(X) \to \mathbb{Q} \to 0$이 완전하므로 $H_0(X)$는 $2$차원이다. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 $H_0(X)$는 경로 성분의 집합을 기저로 갖는 벡터공간과 동형이므로 경로 성분은 정확히 둘이다.

*연결 성분.* 같은 정리의 (1)에 의해 $\mathbb{S}^n$의 두 열린집합 $\mathbb{S}^n - \{a\}$와 $\mathbb{S}^n - \{-a\}$는 $\mathbb{R}^n$과 위상동형이고 $\mathbb{R}^n$의 열린 공은 볼록하여 경로연결이므로, $\mathbb{S}^n$은 [[locally-path-connected-space|국소 경로연결 공간]]이고, 그 항목의 (1)에 의해 $X$의 두 경로 성분 $U$, $V$는 $\mathbb{S}^n$의 열린집합이다. 둘은 서로소이고 합집합이 $X$이며 각각 연결이므로 $X$의 연결 성분이다.

*호몰로지.* 다시 $R$는 아무 환이다. $U$와 $V$는 경로연결이므로 $\tilde{H}_0$은 영가군이다. $p \ge 1$이면 경로 성분 항목의 (4)의 (iii)에 의해 $H_p(U) \oplus H_p(V) \cong H_p(X) = 0$이다. $p < 0$이면 분명하다.

**(2).** $U$와 $V$는 서로소인 열린집합이므로 $\overline{U} \cap V = \emptyset$이고, $U$가 열려 있으므로 $\partial U = \overline{U} - U \subseteq S$이다. $\partial V$도 같다.

거꾸로 $x \in S$이고 $N$이 $x$를 품는 $\mathbb{S}^n$의 열린집합이라 하자. $N$이 $U$와 $V$를 모두 만난다는 것을 보이면 된다. $h : \mathbb{S}^{n-1} \to S$를 위상동형사상이라 하고 $x = h(y_0)$으로 쓴다. $n = 1$이면 $D$를 $S$의 나머지 한 점의 집합이라 하자. $n \ge 2$이면 $h^{-1}(N)$은 $y_0$의 열린 근방이고 $\lVert y - y_0 \rVert^2 = 2 - 2\langle y, y_0 \rangle$이므로, $-1 < s < 1$인 $s$가 있어 $\langle y, y_0 \rangle > s$인 $y \in \mathbb{S}^{n-1}$은 모두 $h^{-1}(N)$에 든다. 이때 $D = h(\{y : \langle y, y_0 \rangle \le s\})$로 둔다. 앞 정리의 (1)의 (ii)와 (iii)에 의해 $D$는 $[0, 1]^{n-1}$과 위상동형이다($n = 1$일 때도 그렇다). 어느 경우나 $S - D \subseteq N$이다.

앞 정리의 (2)에 의해 $\mathbb{S}^n - D$는 경로연결이므로 $U$의 점에서 $V$의 점으로 가는 연속 경로 $\gamma : [0, 1] \to \mathbb{S}^n - D$가 있다. $U$와 $V$는 $\mathbb{S}^n - S$의 서로 다른 경로 성분이므로 $\gamma$는 $S$를 만난다. $\gamma^{-1}(S)$는 공집합이 아닌 닫힌집합이므로 가장 작은 원소 $t_0$이 있고, $\gamma(0) \in U$이므로 $t_0 > 0$이다. $[0, t_0)$에서 $\gamma$는 $\mathbb{S}^n - S$ 안에 있고 $U$에서 출발하므로 $\gamma([0, t_0)) \subseteq U$이다. $\gamma(t_0) \in S - D \subseteq N$이고 $N$은 열려 있으므로 $t_0$보다 조금 작은 $t$에서 $\gamma(t) \in N \cap U$이다. 경로를 거꾸로 따라가면 같은 논법으로 $N \cap V \ne \emptyset$이다.

**(3).** $a \in \mathbb{S}^n$을 잡고 앞 정리의 (1)의 (i)로 얻는 위상동형사상을 $\theta : \mathbb{R}^n \to \mathbb{S}^n - \{a\}$라 하자. $\theta(v)$와 $a$의 내적은 $1 - 2/(\lVert v \rVert^2 + 1)$이므로, $B \subseteq \mathbb{R}^n$이 유계인 것은 $a$가 $\theta(B)$의 폐포에 들지 않는 것과 같다. $\theta(S)$는 $\mathbb{S}^{n-1}$과 위상동형이고 $a$를 품지 않는다. (1)의 두 성분 가운데 $a$를 품는 것을 $U$, 다른 것을 $V$라 하면
$$
\begin{aligned}
&\theta(\mathbb{R}^n - S) \\
&= (U - \{a\}) \cup V
\end{aligned}
$$
이다.

$\mathbb{S}^n$의 공집합이 아닌 열린집합은 한 점이 아니므로 $U - \{a\} \ne \emptyset$이다. $\tilde{H}_p(U) = 0$이므로 [[relative-singular-homology|상대 특이 호몰로지]]의 (5)의 완전열에 의해
$$
\begin{aligned}
&\tilde{H}_p(U - \{a\}) \\
&\cong H_{p+1}(U, U - \{a\})
\end{aligned}
$$
이고, [[local-homology-and-dimension|국소 호몰로지와 차원의 불변성]]의 (2)에 의해 이것은 $p = n - 1$일 때 $R$와 동형이고 그 밖에는 영가군이다. $n \ge 2$이므로 $\tilde{H}_0(U - \{a\}) = 0$이고 $U - \{a\}$는 경로연결이다. 그러므로 $\theta(\mathbb{R}^n - S)$는 공집합이 아니고 경로연결이며 서로소인 두 열린집합의 합집합이고, 이 둘이 그 연결 성분이다.

$U$는 $a$의 열린 근방이고 $V$와 만나지 않으므로 $a \notin \overline{V}$이고 $\theta^{-1}(V)$는 유계이다. $a$의 모든 열린 근방은 $U - \{a\}$와 만나므로($a$의 열린 근방과 $U$의 교집합은 한 점이 아니다) $\theta^{-1}(U - \{a\})$는 유계가 아니다. $a \notin \theta(S)$이므로 $\mathbb{S}^n - \{a\}$ 안에서 $U - \{a\}$와 $V$의 경계는 (2)에 의해 모두 $\theta(S)$이다.

**(4).** $b < c$이면 $\mathbb{R} - \{b, c\}$의 성분은 $b$보다 작은 수들, $b$와 $c$ 사이의 수들, $c$보다 큰 수들의 세 구간이다.
:::

## 예시와 반례

:::example[표준 구면]
$S = \mathbb{S}^{n-1} \subseteq \mathbb{R}^n$($n \ge 2$)이면 두 성분은 $\{x : \lVert x \rVert < 1\}$과 $\{x : \lVert x \rVert > 1\}$입니다. 안쪽은 축약가능하고 바깥쪽은 $\mathbb{S}^{n-1}$과 호모토피 동치이므로 (3)의 호몰로지와 맞습니다.
:::

:::example[모서리가 있는 구면]
$\mathbb{R}^3$의 정육면체의 겉면은 $\mathbb{S}^2$와 위상동형이지만 모서리에서 매끄러운 다양체가 아닙니다. 매끄러운 초곡면의 정리는 여기에 바로 쓸 수 없고, (3)은 쓸 수 있습니다.
:::

:::counterexample[구면이 아닌 집합은 경계가 다를 수 있다]
원에 선분 하나를 바깥쪽으로 붙인 평면의 부분집합 $S = \mathbb{S}^1 \cup \{(t, 0) : 1 \le t \le 2\}$의 여집합도 성분이 둘입니다. 안쪽 성분의 경계는 $\mathbb{S}^1$이고 $S$가 아닙니다. 성분이 둘이라는 것만으로는 (2)가 나오지 않습니다.
:::

:::counterexample[이 정리가 말하지 않는 것]
(1)은 두 성분의 축약 호몰로지가 영가군이라고 말할 뿐, 성분이 열린 공과 위상동형이라고는 말하지 않습니다. 축약 호몰로지가 모두 영가군인 공간이 모두 축약가능한 것은 아니므로 이 증명에서 그런 결론을 끌어낼 수 없습니다.
:::

## 확인 질문

:::check[$n = 1$에서 (3)은 왜 거짓인가?]
(3)의 증명에서 $n \ge 2$를 쓴 곳을 찾으십시오.

---

$U - \{a\}$가 경로연결이라는 곳입니다. $n = 1$이면 $\tilde{H}_0(U - \{a\}) \cong H_1(U, U - \{a\}) \cong R$이므로 $a$를 빼면 $U$가 둘로 나뉩니다. 그래서 $V$와 함께 성분이 셋이 됩니다.
:::

:::check[원과 위상동형인 집합이 구면을 나누는가?]
$S \subseteq \mathbb{S}^3$이 $\mathbb{S}^1$과 위상동형이면 $\mathbb{S}^3 - S$의 성분은 몇 개입니까?

---

하나입니다. [[complements-of-balls-and-spheres|구면에서 공과 구면을 뺀 여집합]]의 (3)에서 $n = 3$, $k = 1$이면 $n - k - 1 = 1$이므로 $\tilde{H}_0 = 0$이고 여집합은 경로연결입니다. 공간을 나누려면 차원이 하나만 낮아야 합니다.
:::
