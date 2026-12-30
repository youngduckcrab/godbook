---
title: 군대수의 마슈케 정리
title_en: Maschke's Theorem for Group Algebras
aliases: [마슈케 정리의 일반형, 군대수가 반단순일 조건, 나누는 표수의 군대수, Maschke theorem over a field, semisimplicity of group algebras]
kind: theorem
field: ring-theory
msc: ["16S34", "20C05", "16D60"]
level: undergrad
summary: 유한군의 군대수가 반단순인 것은 정확히 체의 표수가 군의 위수를 나누지 않을 때임을 대각합 형식으로 증명한다. 반단순이면 모든 유한차원 가군에서 여가군을 얻고, 아니면 증강 아이디얼이 여가군을 갖지 않는다.
requires: [field, group-algebra, characteristic-of-a-ring, semisimple-module, semisimple-ring, jacobson-radical, algebraically-closed-field, trace-form-criterion, general-linear-group-of-a-vector-space, radical-of-a-finite-dimensional-algebra, sums-over-a-finite-group, direct-sum-of-left-modules]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "3.1절, Theorem 3.1, p.33, Proposition 3.2, pp.33–34, Example 3.3, p.34; 3.2절, Corollary 3.6 뒤의 Exercise 의 힌트, p.35; 2.5절, Corollary 2.13, p.26, Proposition 2.16, p.27; 3.6절, Remark 3.13, p.39"
    checked: original
    note: "출처는 사영을 군에 대해 평균하여 불변인 여공간을 만드는 것으로 반단순성을 증명하고, 역은 슈어 보조정리로 자명 표현이 군대수에 들어오고 나가는 사상을 견주어 증명한다. 이 항목은 앞 방향을 대각합 형식으로, 역을 멱영 아이디얼로 증명하고, 평균은 (2)의 (ii)에 따로 적는다. (3)의 (ii)의 여가군이 없다는 증명은 출처의 역의 증명에 나오는 두 사상과 같은 원소를 쓴다. (3)의 (i)의 N² = 0 은 p.35 의 힌트에 있다. (4)의 부등식과 등호 조건은 Corollary 2.13 과 Proposition 2.16 이 유한차원 대수에 대하여 적은 것을 군대수에 쓴 것에 해당한다. 반례 '표수가 위수를 나누면 불변인 여공간이 없을 수 있다'의 군은 Example 3.3 에서 p = 2 인 경우이다. 반례 '군이 유한하다는 가정을 빼면 불변인 여공간이 없을 수 있다'의 표현은 Remark 3.13 이 G = ℤ 에서 직합으로 나뉘지 않지만 기약이 아닌 표현이 있다고 한 것의 한 예이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RepresentationTheory/Maschke.lean:144 (exists_leftInverse_of_injective), Maschke.lean:163 (exists_isCompl)"
    checked: original
    note: "형식 증명도 평균을 쓴다. 체 위에서 군의 위수가 0 이 아니라는 가정 아래 모든 부분가군의 여가군을 얻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한군이고 $e$가 그 항등원이며 $k$가 [[field|체]]라 하자. [[group-algebra|군대수]] $k[G]$와 그 항목의 (6)의 $\varepsilon$, $I_G$, $N$을 쓴다. $k$의 표수 $\operatorname{char} k$는 [[characteristic-of-a-ring|환의 표수]]의 것이고, 여가군은 [[semisimple-module|반단순가군]]의 것이다. $|G|$에 $k$의 단위원을 곱한 원소 $|G| \cdot 1 \in k$를 생각한다.

1. (반단순일 조건) 다음은 서로 동치이다.
   - (가) $k[G]$는 [[semisimple-ring|반단순 대수]]이다.
   - (나) $k$에서 $|G| \cdot 1 \ne 0$이다.
   - (다) $\operatorname{char} k$는 $|G|$를 나누지 않는다.

   특히 $\operatorname{char} k = 0$이면 $k[G]$는 반단순 대수이다.
2. (여가군) $|G| \cdot 1 \ne 0$이라 하고 $V$가 왼쪽 $k[G]$-가군이라 하자.
   - (i) $V$가 유한차원이면 $V$는 반단순가군이고 $V$의 모든 부분가군은 여가군을 갖는다.
   - (ii) $W$가 $V$의 부분가군이고 $P : V \to V$가 $k$-선형사상으로서 $P(V) \subseteq W$이고 모든 $w \in W$에서 $P(w) = w$라 하자. 모든 $v \in V$에서
     $$
     \begin{aligned}
     &\overline{P}(v) = (|G| \cdot 1)^{-1} \\
     &\quad \cdot \sum_{g \in G} g\,P(g^{-1}v)
     \end{aligned}
     $$
     인 함수 $\overline{P}$는 $k[G]$-준동형이고 $\overline{P} \circ \overline{P} = \overline{P}$, $\operatorname{Ran} \overline{P} = W$이다. 따라서 $\operatorname{Ker} \overline{P}$는 $W$의 여가군이다.
3. (반단순이 아닐 때) $|G| \cdot 1 = 0$이라 하자.
   - (i) $N^2 = 0$이고 $kN = \{cN : c \in k\}$는 $\{0\}$이 아닌 양쪽 아이디얼이며 $kN \subseteq \operatorname{Jac}(k[G])$이다. $\operatorname{Jac}$은 [[jacobson-radical|제이컵슨 근기]]이다.
   - (ii) 왼쪽 $k[G]$-가군 $k[G]$에서 증강 아이디얼 $I_G$는 여가군을 갖지 않는다.
4. (차원의 제곱의 합) $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고, $S_1, \dots, S_r$이 어느 둘도 동형이 아닌 단순 왼쪽 $k[G]$-가군으로서 모든 단순 왼쪽 $k[G]$-가군이 이 가운데 하나와 동형이라 하자. 그러면 $\sum_{i=1}^{r} (\dim_k S_i)^2 \le |G|$이고, 등호가 성립하는 것은 정확히 $|G| \cdot 1 \ne 0$일 때이다.
:::

:::english
Let $G$ be a finite group with identity $e$ and let $k$ be a field. We use the group algebra $k[G]$ and the $\varepsilon$, $I_G$, $N$ of (6) of that entry. The characteristic $\operatorname{char} k$ is that of the entry on the characteristic of a ring, and complements are those of the entry on semisimple modules. We consider the element $|G| \cdot 1 \in k$, the identity of $k$ multiplied by $|G|$.

1. (When it is semisimple) The following are equivalent.
   - (a) $k[G]$ is a semisimple algebra.
   - (b) $|G| \cdot 1 \ne 0$ in $k$.
   - (c) $\operatorname{char} k$ does not divide $|G|$.

   In particular $k[G]$ is a semisimple algebra if $\operatorname{char} k = 0$.
2. (Complements) Suppose $|G| \cdot 1 \ne 0$ and let $V$ be a left $k[G]$-module.
   - (i) If $V$ is finite-dimensional, then $V$ is a semisimple module and every submodule of $V$ has a complement.
   - (ii) Let $W$ be a submodule of $V$ and let $P : V \to V$ be a $k$-linear map with $P(V) \subseteq W$ and $P(w) = w$ for all $w \in W$. The function $\overline{P}$ given for all $v \in V$ by
     $$
     \begin{aligned}
     &\overline{P}(v) = (|G| \cdot 1)^{-1} \\
     &\quad \cdot \sum_{g \in G} g\,P(g^{-1}v)
     \end{aligned}
     $$
     is a $k[G]$-homomorphism, and $\overline{P} \circ \overline{P} = \overline{P}$, $\operatorname{Ran} \overline{P} = W$. Hence $\operatorname{Ker} \overline{P}$ is a complement of $W$.
3. (When it is not semisimple) Suppose $|G| \cdot 1 = 0$.
   - (i) $N^2 = 0$, $kN = \{cN : c \in k\}$ is a two-sided ideal other than $\{0\}$, and $kN \subseteq \operatorname{Jac}(k[G])$, where $\operatorname{Jac}$ is the Jacobson radical.
   - (ii) In the left $k[G]$-module $k[G]$ the augmentation ideal $I_G$ has no complement.
4. (Sum of the squares of the dimensions) Let $k$ be an algebraically closed field, and let $S_1, \dots, S_r$ be simple left $k[G]$-modules, no two isomorphic, such that every simple left $k[G]$-module is isomorphic to one of them. Then $\sum_{i=1}^{r} (\dim_k S_i)^2 \le |G|$, with equality exactly when $|G| \cdot 1 \ne 0$.
:::

## 직관

복소수체 위의 [[maschke-theorem|마슈케 정리]]는 불변 부분공간에 불변인 여공간이 있다는 정리였습니다. 증명은 아무 사영이나 하나 잡아 군 전체에 대해 평균하는 것이었고, 평균하려면 $|G|$로 나누어야 합니다. 체를 바꾸면 이 나눗셈이 막힐 수 있습니다. 이 정리는 막히는 곳이 정확히 그곳뿐임을 말합니다.

군대수로 말하면 더 짧은 증명이 있습니다. $g$를 왼쪽에 곱하는 사상은 기저인 군의 원소들을 자리바꿈합니다. $g \ne e$이면 제자리에 남는 것이 없으므로 대각합이 $0$이고, $g = e$이면 모두 남으므로 $|G|$입니다. 그래서 대각합 형식은 $x$의 계수를 $|G|$배로 하나씩 읽어 냅니다. $|G|$가 $0$이 아니면 아무것도 놓치지 않으므로 반단순이고, $|G|$가 $0$이면 대각합 형식은 통째로 $0$입니다.

$|G|$가 $0$일 때 무엇이 방해하는지도 보입니다. 군의 원소를 모두 더한 $N$이 제곱해서 $0$이 됩니다. 자명 가군은 $k[G]$ 안에 $kN$으로 들어 있고 $k[G]/I_G$로도 나오는데, 이때는 $N$이 $I_G$ 안으로 들어가 버려서 $I_G$의 옆자리에 놓을 것이 남지 않습니다.

## 증명

:::idea
$x = \sum a_g g$에 대하여 $T(x, h^{-1}) = |G| \cdot a_h$를 계산하고 대각합 형식의 판정을 쓴다. 거꾸로 $|G| \cdot 1 = 0$이면 $kN$이 멱영 아이디얼이다.
:::

:::hint
(3)의 (ii)에서 여가군 $K$의 원소 $v$를 잡고 $gv - v$가 어디에 속하는지 본다.
:::

:::proof
**1의 증명.** (나)와 (다)가 같다는 것은 환의 표수의 (1)이다.

(나) ⇒ (가). $T$가 [[trace-form-criterion|대각합 형식에 의한 반단순 판정]]의 대각합 형식이라 하자. $g \in G$를 왼쪽에 곱하는 사상 $L_g : k[G] \to k[G]$는 기저의 원소 $x \in G$를 $gx$로 보낸다. 곧 $x$를 $gx$로 보내는 치환이 정하는 선형사상이므로, [[general-linear-group-of-a-vector-space|벡터공간의 일반선형군]]의 (7)의 (iii)에 의해 $\operatorname{tr} L_g$는 $gx = x$인 $x \in G$의 개수에 $1$을 곱한 것이다. $gx = x$는 $g = e$와 같으므로 $\operatorname{tr} L_e = |G| \cdot 1$이고, $g \ne e$이면 $\operatorname{tr} L_g = 0$이다. $x = \sum_{g \in G} a_g g$이고 $h \in G$이면
$$
\begin{aligned}
T(x, h^{-1}) &= \sum_{g \in G} a_g \operatorname{tr} L_{gh^{-1}} \\
&= (|G| \cdot 1)\,a_h
\end{aligned}
$$
이다. 모든 $y$에서 $T(x, y) = 0$이면 모든 $h$에서 $(|G| \cdot 1)\,a_h = 0$이고, (나)에 의해 $a_h = 0$이므로 $x = 0$이다. 그 항목의 (1)의 (ii)와 (iii)에 의해 $k[G]$는 반단순 대수이다.

(가) ⇒ (나). $|G| \cdot 1 = 0$이라 하자. $N \ne 0$이고, 군대수의 (6)의 (iii)에 의해 $x \in k[G]$이면 $xN = Nx = \varepsilon(x)N$이므로 $kN$은 양쪽 아이디얼이고 $N^2 = |G| \cdot N = 0$이다. $(cN)(c'N) = cc'N^2 = 0$이므로 $kN$은 $\{0\}$이 아닌 멱영 양쪽 아이디얼이고, [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (3)에 의해 $k[G]$는 반단순 대수가 아니다.

$\operatorname{char} k = 0$이면 $0$은 자연수 $|G|$를 나누지 않으므로 (다)가 성립한다.

**2의 증명.** (i) (1)과 유한차원 대수의 근기의 (3)에 의해 $V$는 반단순가군이고, 반단순가군의 (2)에 의해 모든 부분가군이 여가군을 갖는다.

(ii) $\overline{P}$는 $k$-선형이다. $h \in G$, $v \in V$이면 $g = hl$로 바꾸어([[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1))
$$
\begin{aligned}
&\sum_{g \in G} g\,P(g^{-1}hv) \\
&\quad = \sum_{l \in G} hl\,P(l^{-1}v)
\end{aligned}
$$
이므로 $\overline{P}(hv) = h\overline{P}(v)$이고, 군대수의 (3)의 (ii)에 의해 $\overline{P}$는 $k[G]$-준동형이다. $P(g^{-1}v) \in W$이므로 $\overline{P}(v) \in W$이다. $w \in W$이면 $g^{-1}w \in W$이므로 $g\,P(g^{-1}w) = w$이고, $|G|$개를 더해 나누면 $\overline{P}(w) = w$이다. 따라서 $\operatorname{Ran} \overline{P} = W$이고 $\overline{P} \circ \overline{P} = \overline{P}$이다. [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (3)에 의해 $V$는 $W$, $\operatorname{Ker} \overline{P}$의 내부 직합이다.

**3의 증명.** (i) 앞부분은 (1)의 증명에서 보였다. 멱영 아이디얼은 유한차원 대수의 근기의 (1)의 (ii)에 의해 근기에 포함된다.

(ii) $k[G]$가 $I_G$와 왼쪽 아이디얼 $K$의 내부 직합이라 하자. $\dim_k I_G = |G| - 1$이므로 $K \ne \{0\}$이고, $0$이 아닌 $v \in K$를 잡을 수 있다. $g \in G$이면 $gv - v = (g - e)v$는 $K$에 속하고, $I_G$가 양쪽 아이디얼이므로 $I_G$에도 속한다. 따라서 $gv - v = 0$이다. 군대수의 (6)의 (iii)에 의해 $v = cN$인 $c \in k$가 있다. 그런데 $\varepsilon(v) = c\,(|G| \cdot 1) = 0$이므로 $v \in I_G \cap K = \{0\}$이 되어 모순이다.

**4의 증명.** $\dim_k k[G] = |G|$이므로 유한차원 대수의 근기의 (4)에 의해 합은 $|G|$ 이하이고, 등호는 $k[G]$가 반단순 대수일 때만 성립한다. (1)을 쓴다.
:::

## 예시와 반례

:::example[원소가 두 개인 군]
$G = \{e, g\}$이고 $\operatorname{char} k \ne 2$이면 $e_{+} = \tfrac{1}{2}(e + g)$와 $e_{-} = \tfrac{1}{2}(e - g)$는 멱등원이고 $e_{+} + e_{-} = e$, $e_{+}e_{-} = 0$입니다. 따라서 $k[G] \cong k \times k$입니다. $\operatorname{char} k = 2$이면 $(e + g)^2 = 2(e + g) = 0$이므로 반단순이 아닙니다.
:::

:::counterexample[표수가 위수를 나누면 불변인 여공간이 없을 수 있다]
$\operatorname{char} k = 2$이고 $G = \{e, g\}$가 $k^2$에 $g = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$로 작용한다고 합시다. $g^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$는 단위행렬이므로 정말 작용입니다. $ke_1$은 불변 부분공간입니다. 불변인 여공간이 있다면 $1$차원이고 $g$의 고유벡터 $x$가 생성합니다. $g$의 고윳값은 $1$뿐이고 $gx = x$이면 $x$의 둘째 성분이 $0$이므로 $x \in ke_1$이 되어, 그런 여공간은 없습니다.
:::

:::counterexample[군이 유한하다는 가정을 빼면 불변인 여공간이 없을 수 있다]
정수의 덧셈군은 $\mathbb{C}^2$에 $n$을 $\begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}$으로 보내는 준동형으로 작용합니다. 표수가 $0$인데도 불변 부분공간 $\mathbb{C}e_1$에는 불변인 여공간이 없습니다. $n = 1$의 행렬의 고유벡터가 $\mathbb{C}e_1$에만 있기 때문입니다. 유한군이 아니면 평균을 낼 수 없습니다.
:::

## 확인 질문

:::check[$|G| = 1$이면 정리는 무엇을 말하는가?]
$|G| \cdot 1 = 1 \ne 0$이므로 모든 체 $k$에서 $k[G] = k$가 반단순이라고 말합니다. 체는 언제나 반단순환이므로 맞습니다.
:::

:::check[$|G| = 12$일 때 $k[G]$가 반단순이 아닌 체는 어떤 체인가?]
표수가 $12$를 나누는 체, 곧 표수가 $2$이거나 $3$인 체입니다.
:::
