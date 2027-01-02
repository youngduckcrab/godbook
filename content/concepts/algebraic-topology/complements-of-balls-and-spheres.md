---
title: 구면에서 공과 구면을 뺀 여집합
title_en: Complements of Embedded Balls and Spheres
aliases: [구면에 놓인 공과 구면의 여집합, 여집합의 호몰로지, 입체사영과 뚜껑, complements of embedded balls and spheres, homology of the complement of an embedded sphere]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55N10", "57N65"]
level: grad
summary: 구면 안에 정육면체와 위상동형인 부분집합이 어떻게 놓여 있든 그 여집합의 축약 호몰로지는 모두 영가군이고, k차원 구면과 위상동형인 부분집합의 여집합은 n-k-1차원 구면과 같은 호몰로지를 가진다는 것을 증명한다. 일반 차원의 입체사영과 뚜껑의 위상동형도 함께 적는다.
requires: [module, singular-homology, unit-sphere-in-rn, homeomorphism, singular-homology-of-balls-and-spheres, singular-homology-and-path-components, singular-mayer-vietoris-sequence, relative-singular-homology, sphere-is-simply-connected, compact-subset-of-hausdorff-is-closed, orthonormal-basis-exists]
sources:
  - ref: isabelle-hol-homology
    loc: "Invariance_of_Domain.thy:519–787, 874–961, 1114–1130"
    checked: original
    note: "출처는 위상동형인 두 닫힌집합의 여집합의 호몰로지가 같다는 것을 차원을 올려 가며 증명한다. 이 항목은 정육면체와 구면만 다루고, 정육면체를 반으로 나누는 방법과 마이어–비토리스 완전열을 쓴다."
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications, Theorem 38.4–Example 38.5, p. 112"
    checked: original
    note: "출처는 유클리드 공간의 콤팩트집합의 체흐 코호몰로지와 여집합의 축약 호몰로지가 동형이라는 알렉산더 쌍대성을 적고, 평면 안의 원에 쓴다. 이 항목은 구면 안에서 말하고 쌍대성을 쓰지 않는다."
  - ref: chen-napkin
    loc: "Excision and relative homology 장, A few harder problems to think about 절, tex/homology/excision.tex:540–559"
    checked: original
    note: "(2)와 (3)의 정수 계수의 경우가 이 문제의 힌트에 귀납의 두 단계로 적혀 있다. 출처는 증명을 다른 책에 맡긴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$R$는 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $n \ge 1$은 정수, $p$는 정수이다. $\mathbb{S}^n$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]], $\mathbb{B}^n$은 [[singular-homology-of-balls-and-spheres|공과 구면의 특이 호몰로지]], $\tilde{H}_p(X; R)$는 [[singular-homology|특이 호몰로지]]의 것이다. $\tilde{H}_p$를 쓰는 공간은 공집합이 아니다. 정수 $k \ge 0$에 대하여 $[0, 1]^k$은 $\mathbb{R}^k$의 부분공간이고 $[0, 1]^0$은 한 점이다. 부분집합에는 부분공간 위상을 준다. $a \in \mathbb{S}^n$이면 $a^\perp = \{v \in \mathbb{R}^{n+1} : \langle v, a \rangle = 0\}$으로 쓴다. 이것은 $n$차원 부분공간이므로 [[orthonormal-basis-exists|정규직교 기저]]를 골라 $\mathbb{R}^n$과 거리를 보존하며 대응시킬 수 있다.

다음이 성립한다.

1. (입체사영, 뚜껑, 정육면체) $a \in \mathbb{S}^n$이라 하자.
   - (i) $\sigma_a(x) = (1 - \langle x, a \rangle)^{-1}(x - \langle x, a \rangle a)$로 정한 $\sigma_a : \mathbb{S}^n - \{a\} \to a^\perp$는 [[homeomorphism|위상동형사상]]이고, 그 역함수는 $v$를
     $$
     \frac{(\lVert v \rVert^2 - 1)a + 2v}{\lVert v \rVert^2 + 1}
     $$
     로 보낸다.
   - (ii) $-1 < s < 1$이면 $\{x \in \mathbb{S}^n : \langle x, a \rangle \le s\}$는 $\mathbb{B}^n$과 위상동형이다.
   - (iii) $\mathbb{B}^k$와 $[0, 1]^k$은 모든 $k \ge 0$에서 위상동형이다.
2. (공의 여집합) $k \ge 0$이고 $D \subseteq \mathbb{S}^n$이 $[0, 1]^k$과 위상동형이면 $\mathbb{S}^n - D$는 공집합이 아니고, 모든 $p$에서 $\tilde{H}_p(\mathbb{S}^n - D; R)$는 영가군이다. 특히 $\mathbb{S}^n - D$는 경로연결이다.
3. (구면의 여집합) $0 \le k < n$이고 $S \subseteq \mathbb{S}^n$이 $\mathbb{S}^k$와 위상동형이면 $\mathbb{S}^n - S$는 공집합이 아니고, $\tilde{H}_p(\mathbb{S}^n - S; R)$는 $p = n - k - 1$일 때 $R$와 동형이며 $p \ne n - k - 1$이면 영가군이다.
4. (같은 차원) $S \subseteq \mathbb{S}^n$이 $\mathbb{S}^n$과 위상동형이면 $S = \mathbb{S}^n$이다.
:::

:::english
Let $R$ be a commutative ring with identity, $n \ge 1$ an integer and $p$ an integer. Spaces for which $\tilde{H}_p$ is written are nonempty. For an integer $k \ge 0$, $[0, 1]^k$ is a subspace of $\mathbb{R}^k$, and $[0, 1]^0$ is a point. For $a \in \mathbb{S}^n$ write $a^\perp = \{v \in \mathbb{R}^{n+1} : \langle v, a \rangle = 0\}$, a subspace of dimension $n$, which an orthonormal basis identifies isometrically with $\mathbb{R}^n$.

The following hold.

1. (Stereographic projection, caps, cubes) Let $a \in \mathbb{S}^n$.
   - (i) The map $\sigma_a : \mathbb{S}^n - \{a\} \to a^\perp$ given by $\sigma_a(x) = (1 - \langle x, a \rangle)^{-1}(x - \langle x, a \rangle a)$ is a homeomorphism, whose inverse sends $v$ to $((\lVert v \rVert^2 - 1)a + 2v)/(\lVert v \rVert^2 + 1)$.
   - (ii) If $-1 < s < 1$, then $\{x \in \mathbb{S}^n : \langle x, a \rangle \le s\}$ is homeomorphic to $\mathbb{B}^n$.
   - (iii) $\mathbb{B}^k$ and $[0, 1]^k$ are homeomorphic for every $k \ge 0$.
2. (Complement of a ball) If $k \ge 0$ and $D \subseteq \mathbb{S}^n$ is homeomorphic to $[0, 1]^k$, then $\mathbb{S}^n - D$ is nonempty and $\tilde{H}_p(\mathbb{S}^n - D; R)$ is zero for all $p$. In particular $\mathbb{S}^n - D$ is path-connected.
3. (Complement of a sphere) If $0 \le k < n$ and $S \subseteq \mathbb{S}^n$ is homeomorphic to $\mathbb{S}^k$, then $\mathbb{S}^n - S$ is nonempty, and $\tilde{H}_p(\mathbb{S}^n - S; R)$ is isomorphic to $R$ for $p = n - k - 1$ and zero for $p \ne n - k - 1$.
4. (Equal dimension) If $S \subseteq \mathbb{S}^n$ is homeomorphic to $\mathbb{S}^n$, then $S = \mathbb{S}^n$.
:::

## 직관

반듯하게 놓인 구면의 여집합은 눈에 보입니다. $\mathbb{S}^2$에서 적도를 빼면 두 조각이 남고, $\mathbb{S}^3$에서 반듯한 원을 빼면 그 원을 감는 원 하나의 호몰로지가 남습니다. 그러나 위상동형이라는 조건은 모양을 거의 묶지 않습니다. 구면 안의 원은 매듭지어 있을 수도 있고, 어느 점에서도 접선이 없을 수도 있습니다.

이 정리는 여집합의 호몰로지가 그런 모양을 보지 못한다고 말합니다. 여집합 자체가 서로 위상동형이라는 말은 아닙니다. 호몰로지만 같습니다.

(2)의 증명은 반으로 나누는 논법입니다. 여집합에 경계가 아닌 순환이 있다면 정육면체를 반으로 자른 두 조각 가운데 하나의 여집합에서도 경계가 아닙니다. 이것을 되풀이하면 조각은 한 차원 낮은 정육면체로 줄어드는데, 그 여집합에서는 이 순환이 경계입니다. 경계를 만드는 사슬은 콤팩트한 부분만 지나므로 조각이 그 정육면체로 다 줄어들기 전에 이미 피해 갈 수 있고, 여기서 모순이 나옵니다.

## 증명

:::idea
(2)는 $k$에 대한 귀납법과 콤팩트 받침, (3)은 구면을 두 반구로 나눈 마이어–비토리스 완전열이다. (4)는 (3)의 귀납을 한 번 더 했을 때 $\tilde{H}_{-1} = 0$과 어긋나는 것을 본다.
:::

:::hint
$D$의 두 반쪽 $D'$, $D''$의 여집합은 열린집합이고, 교집합은 $\mathbb{S}^n - D$, 합집합은 $\mathbb{S}^n - (D' \cap D'')$입니다.
:::

:::hint
줄어드는 닫힌 조각들의 여집합은 커지는 열린집합들입니다. 콤팩트집합이 그 합집합에 들면 하나에 이미 듭니다.
:::

:::proof
계수 $R$를 적지 않는다.

**(1).** (i) $x \ne a$이면 $\alpha = \langle x, a \rangle < 1$이고 $\sigma_a$는 연속이며 값이 $a^\perp$에 든다. $x = \alpha a + w$, $w \in a^\perp$, $\lVert w \rVert^2 = 1 - \alpha^2$으로 쓰면 $v = \sigma_a(x) = (1 - \alpha)^{-1}w$이고
$$
\lVert v \rVert^2 = \frac{1 - \alpha^2}{(1 - \alpha)^2} = \frac{1 + \alpha}{1 - \alpha}
$$
이다. 그러므로 $\lVert v \rVert^2 + 1 = 2/(1 - \alpha)$, $\lVert v \rVert^2 - 1 = 2\alpha/(1 - \alpha)$이고 적은 식에 넣으면 $\alpha a + w = x$가 된다. 거꾸로 $v \in a^\perp$에서 적은 식의 값을 $x$라 하면 $\lVert x \rVert^2 = ((\lVert v \rVert^2 - 1)^2 + 4\lVert v \rVert^2)/(\lVert v \rVert^2 + 1)^2 = 1$이고, $\langle x, a \rangle = 1 - 2/(\lVert v \rVert^2 + 1) < 1$이므로 $x \ne a$이며 $\sigma_a(x) = v$이다. 두 식은 모두 연속이다.

(ii) $(1 + \alpha)/(1 - \alpha) = 2/(1 - \alpha) - 1$은 $-1 \le \alpha < 1$에서 증가하므로 $\langle x, a \rangle \le s$인 것은 $\lVert \sigma_a(x) \rVert^2 \le (1 + s)/(1 - s)$인 것과 같다. 오른쪽은 양수이므로 이 집합은 $a^\perp$의 반지름이 양수인 닫힌 공과, 따라서 $\mathbb{B}^n$과 위상동형이다.

(iii) $k = 0$이면 둘 다 한 점이다. $k \ge 1$이면 $[0, 1]^k$은 $[-1, 1]^k$과 위상동형이다. $|x|_\infty$를 좌표의 절댓값 가운데 가장 큰 것이라 하면 $|x|_\infty \le \lVert x \rVert \le \sqrt{k}\,|x|_\infty$이다. $0$을 $0$으로, $x \ne 0$을 $\lVert x \rVert^{-1}|x|_\infty x$로 보내는 함수는 $[-1, 1]^k$에서 $\mathbb{B}^k$로 가고, $y \ne 0$을 $|y|_\infty^{-1}\lVert y \rVert y$로 보내는 함수는 $\mathbb{B}^k$에서 $[-1, 1]^k$으로 간다. 한 함수의 값은 원래 벡터의 양수배이므로 둘은 서로 역이다. $0$이 아닌 점에서는 분명히 연속이고, 값의 노름이 $\sqrt{k}\lVert x \rVert$ 이하이므로 $0$에서도 연속이다.

**(2).** $D$는 콤팩트하므로 $\mathbb{S}^n$의 닫힌집합이다([[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]). $D = \mathbb{S}^n$이면 $\mathbb{S}^n$은 공집합이 아닌 볼록집합 $[0, 1]^k$과 위상동형이므로 $\tilde{H}_n(\mathbb{S}^n) = 0$인데, 이것은 공과 구면의 특이 호몰로지의 (1)에 어긋난다($R \ne 0$이다). 따라서 $\mathbb{S}^n - D \ne \emptyset$이다.

호몰로지에 대한 주장을 $k$에 대한 귀납법으로 모든 $D$와 $p$에서 보인다. $k = 0$이면 $D$는 한 점이고 [[sphere-is-simply-connected|구면의 단일연결]]의 (2)에 의해 $\mathbb{S}^n - D$는 한 점으로 변형 수축된다.

$k \ge 1$이고 $k - 1$에서 성립한다고 하자. $h : [0, 1]^{k-1} \times [0, 1] \to D$를 위상동형사상이라 하고, 닫힌구간 $I \subseteq [0, 1]$에 대하여 $D_I = h([0, 1]^{k-1} \times I)$로 쓴다. 이것은 콤팩트하므로 닫힌집합이고, $\mathbb{S}^n - D_I$는 공집합이 아닌 $\mathbb{S}^n - D$를 품는 열린집합이다.

*반으로 나누기.* $I = [s, t]$, $s < t$, $m = (s + t)/2$라 하고 $A = \mathbb{S}^n - D_{[s,m]}$, $B = \mathbb{S}^n - D_{[m,t]}$로 두자. $h$가 단사이므로 $A \cap B = \mathbb{S}^n - D_I \ne \emptyset$이고 $A \cup B = \mathbb{S}^n - D_{\{m\}}$이다. $D_{\{m\}}$은 $[0, 1]^{k-1}$과 위상동형이므로 귀납 가정에 의해 $\tilde{H}_{p+1}(A \cup B) = 0$이고, [[singular-mayer-vietoris-sequence|마이어–비토리스 완전열]]의 (2)에 의해
$$
\tilde{H}_p(A \cap B) \to \tilde{H}_p(A) \oplus \tilde{H}_p(B)
$$
는 단사이다. 이 준동형의 두 성분은 부호를 빼면 포함함수가 유도하는 것이다. 그러므로 $\tilde{H}_p(\mathbb{S}^n - D_I)$의 $0$이 아닌 원소의 상은 $\tilde{H}_p(\mathbb{S}^n - D_{[s,m]})$과 $\tilde{H}_p(\mathbb{S}^n - D_{[m,t]})$ 가운데 적어도 하나에서 $0$이 아니다.

*줄어드는 구간.* $\xi \in \tilde{H}_p(\mathbb{S}^n - D)$가 $0$이 아니라고 하자. $I_0 = [0, 1]$에서 시작하여, $I_j$의 왼쪽 반 $I'$에 대한 $\tilde{H}_p(\mathbb{S}^n - D_{I'})$에서 $\xi$의 상이 $0$이 아니면 $I_{j+1} = I'$, 그렇지 않으면 $I_{j+1}$을 오른쪽 반으로 정한다. 그러면 모든 $j$에서 $\xi$의 $\tilde{H}_p(\mathbb{S}^n - D_{I_j})$에서의 상은 $0$이 아니다. $I_j$들의 길이는 $2^{-j}$이므로 교집합은 한 점 $\{c\}$이고, $h$가 단사이므로 $\bigcap_j D_{I_j} = D_{\{c\}}$이다.

$L = \mathbb{S}^n - D$, $X = \mathbb{S}^n - D_{\{c\}}$이라 하자. 귀납 가정에 의해 $\xi$의 $\tilde{H}_p(X)$에서의 상은 $0$이다. [[relative-singular-homology|상대 특이 호몰로지]]의 (6)의 (ii)를 $A = \emptyset$으로 쓰면 콤팩트집합 $K \subseteq X$가 있어 $\xi$의 $H_p(L \cup K)$에서의 상이 이미 $0$이다. 열린집합 $\mathbb{S}^n - D_{I_j}$들은 $j$에 따라 커지고 합집합이 $X$이므로 $K \subseteq \mathbb{S}^n - D_{I_j}$인 $j$가 있다. $L \subseteq \mathbb{S}^n - D_{I_j}$이므로 $\xi$의 $H_p(\mathbb{S}^n - D_{I_j})$에서의 상은 $0$이다. 축약 호몰로지는 호몰로지의 부분가군이므로 $I_j$의 선택에 어긋난다.

마지막 문장은 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (3)이다.

**(3), (4).** $0 \le k \le n$이고 $h : \mathbb{S}^k \to S \subseteq \mathbb{S}^n$이 위상동형사상이라 하자. $S$는 콤팩트하므로 닫힌집합이다.

*$k = 0$.* $S = \{a, b\}$, $a \ne b$이고 $n \ge 1$이므로 $\mathbb{S}^n - S \ne \emptyset$이다. $A = \mathbb{S}^n - \{a\}$와 $B = \mathbb{S}^n - \{b\}$는 열린집합이고 합집합이 $\mathbb{S}^n$, 교집합이 $\mathbb{S}^n - S$이며 (2)에 의해 둘의 축약 호몰로지는 모두 영가군이다. 마이어–비토리스 완전열의 (2)에 의해 $\tilde{H}_p(\mathbb{S}^n - S) \cong \tilde{H}_{p+1}(\mathbb{S}^n)$이고, 이것은 $p = n - 1$일 때만 $R$와 동형이고 그 밖에는 영가군이다.

*$k \ge 1$.* $k - 1$에서 (3)이 성립한다고 하자($k - 1 < n$이다). $D_+$와 $D_-$를 $x_{k+1} \ge 0$인 $\mathbb{S}^k$의 점들과 $x_{k+1} \le 0$인 점들의 $h$에 의한 상이라 하자. (1)의 (ii)($a = \mp e_{k+1}$, $s = 0$)와 (iii)에 의해 둘은 $[0, 1]^k$과 위상동형이다. $D_+ \cup D_- = S$이고, $S' = D_+ \cap D_-$는 $x_{k+1} = 0$인 점들의 상이므로 $\mathbb{S}^{k-1}$과 위상동형이다. $A = \mathbb{S}^n - D_+$와 $B = \mathbb{S}^n - D_-$는 열린집합이고
$$
\begin{aligned}
A \cap B &= \mathbb{S}^n - S, \\
A \cup B &= \mathbb{S}^n - S'
\end{aligned}
$$
이다. (2)에 의해 $A$와 $B$는 공집합이 아니고 경로연결이며 축약 호몰로지가 모두 영가군이다.

$k < n$이면 $A \cap B \ne \emptyset$이다. 공집합이라면 $A \cup B$는 공집합이 아닌 서로소인 두 열린집합의 합집합이므로 경로연결이 아니고, $\tilde{H}_0(\mathbb{S}^n - S') \ne 0$이다. 그러나 귀납 가정에 의해 $\tilde{H}_0(\mathbb{S}^n - S')$은 $n - (k - 1) - 1 = 0$, 곧 $k = n$이 아니면 영가군이다. 그러므로 마이어–비토리스 완전열의 (2)를 쓸 수 있고
$$
\begin{aligned}
&\tilde{H}_p(\mathbb{S}^n - S) \\
&\cong \tilde{H}_{p+1}(\mathbb{S}^n - S')
\end{aligned}
$$
이다. 오른쪽은 $p + 1 = n - (k - 1) - 1$, 곧 $p = n - k - 1$일 때 $R$와 동형이고 그 밖에는 영가군이다. 이것으로 (3)이 증명되었다.

$k = n$이고 $S \ne \mathbb{S}^n$이라 하자. 그러면 $A \cap B \ne \emptyset$이므로 같은 완전열에서
$$
\begin{aligned}
&\tilde{H}_0(\mathbb{S}^n - S') \\
&\cong \tilde{H}_{-1}(\mathbb{S}^n - S) = 0
\end{aligned}
$$
이다. 그런데 $S'$은 $\mathbb{S}^{n-1}$과 위상동형이므로 (3)에 의해 $\tilde{H}_0(\mathbb{S}^n - S') \cong R \ne 0$이다. 모순이므로 $S = \mathbb{S}^n$이다.
:::

## 예시와 반례

:::example[구면 안의 원]
$\mathbb{S}^3$ 안에 원과 위상동형인 부분집합 $S$가 있으면 $\mathbb{S}^3 - S$는 경로연결이고 $H_1(\mathbb{S}^3 - S; \mathbb{Z}) \cong \mathbb{Z}$이며 $H_2$와 $H_3$은 영가군입니다. $S$가 어떻게 놓여 있는지는 이 결과에 나타나지 않습니다. 그래서 호몰로지만으로는 매듭을 구별할 수 없습니다.
:::

:::example[두 점]
$n = 1$, $k = 0$이면 $\mathbb{S}^1$에서 두 점을 뺀 것은 두 개의 열린 호입니다. (3)은 $\tilde{H}_0 \cong R$라고 말하고, 경로 성분이 둘인 것과 맞습니다.
:::

:::counterexample[구면 대신 유클리드 공간에 놓으면]
(3)에서 $\mathbb{S}^n$을 $\mathbb{R}^n$으로 바꾸면 거짓입니다. $\mathbb{R}^2$에서 $\mathbb{S}^1$을 빼면 바깥쪽 $\{x : \lVert x \rVert > 1\}$이 원과 호모토피 동치이므로 $H_1(\mathbb{R}^2 - \mathbb{S}^1; R) \cong R$입니다. $\mathbb{S}^2$에서는 바깥쪽에 점 하나가 더 있어 이 순환이 경계가 됩니다.
:::

## 확인 질문

:::check[콤팩트 받침을 어디에 쓰는가?]
모든 $j$에서 $\xi$의 상이 $0$이 아니라는 것만으로 극한인 $\mathbb{S}^n - D_{\{c\}}$에서도 $0$이 아니라고 할 수 있는 까닭은 무엇입니까?

---

$\xi$를 경계로 만드는 사슬은 유한 개의 단체로 되어 있어 콤팩트집합 안에 있습니다. 그 콤팩트집합은 $D_{\{c\}}$를 피하므로 $D_{I_j}$가 충분히 가늘어지면 $D_{I_j}$도 피합니다. 그래서 극한에서 경계이면 어떤 $j$에서 이미 경계입니다.
:::

:::check[$k = n$일 때의 식]
(3)의 식에 $k = n$을 넣으면 $p = -1$이 나옵니다. 이것을 어떻게 읽어야 합니까?

---

$\mathbb{S}^n - S$가 공집합이라는 (4)로 읽습니다. 이 사이트는 공집합의 축약 호몰로지를 정의하지 않으므로 (3)은 $k < n$에서만 말하고 $k = n$은 따로 적었습니다.
:::
