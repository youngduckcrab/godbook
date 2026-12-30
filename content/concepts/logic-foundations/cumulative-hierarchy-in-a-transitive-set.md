---
title: 추이적 집합 안의 누적 위계
title_en: "The Cumulative Hierarchy inside a Transitive Set"
aliases: [누적 위계, 폰 노이만 위계, 집합의 높이, cumulative hierarchy, von Neumann hierarchy, rank of a set]
kind: theorem
field: logic-foundations
msc: ["03E30", "03E10"]
level: undergrad
proof: full
summary: "추이적 집합 하나를 정해 놓고, 정렬집합의 차례를 따라 앞 단계의 부분집합인 원소를 모두 모으는 단계를 초한 재귀로 만든다. 단계가 차례로 커지는 추이적 집합이라는 것과, 소속 관계가 정초인 것이 단계들이 전체를 채우는 것과 같고 그때 각 단계가 높이로 정해진다는 것을 증명한다."
requires: [set, subset, power-set, function, set-operations, family-of-sets, relation, recursion-theorem, chain-and-initial-segment, well-ordered-set, initial-segments-of-well-ordered-sets, transfinite-induction, extension-order-on-partial-functions, transfinite-recursion-theorem, comparison-of-well-ordered-sets, order-type-in-a-hartogs-set, well-founded-relation, height-function-of-a-well-founded-relation, von-neumann-ordinals]
sources:
  - ref: mathlib4-set-theory
    loc: "vonNeumann 부터 vonNeumann_of_isSuccPrelimit 까지, SetTheory/ZFC/VonNeumann.lean:38–126"
    checked: original
    note: "출처는 모든 서수에 대하여 V_o 를 앞 단계들의 멱집합의 합집합으로 정한다. 이 항목은 추이적 집합 M 을 정하고 M 의 원소만 모으며, 차례를 정렬집합 W 의 원소로 매긴다. (1)의 식은 mem_vonNeumann' 에, (4)의 (i)과 (ii)는 mem_vonNeumann(76)에, (iii)은 subset_vonNeumann(61)에 대응한다. (2)의 (i), (iii), (iv)는 vonNeumann_zero, vonNeumann_add_one, vonNeumann_of_isSuccPrelimit 에, (ii)는 isTransitive_vonNeumann(50)과 vonNeumann_subset_of_le(58)에 대응한다."
  - ref: open-logic-project-text
    loc: "Defining the Stages as the V_αs, defValphas, content/set-theory/spine/idea.tex:16–24; The Transfinite Recursion Theorem(s), content/set-theory/spine/recursion.tex:14–128; Basic Properties of Stages, content/set-theory/spine/stagesbasics.tex:10–77; Rank, content/set-theory/spine/rank.tex:13–50; Foundation, content/set-theory/spine/foundation.tex:59–94; Rank, zfminusregularityfoundation, content/set-theory/spine/rank.tex:119–126"
    checked: original
    note: "출처는 V_α 를 모든 서수에 대하여 정하고, 재귀의 정당화에 치환 공리를 쓴다. 이 항목은 값이 𝒫(M) 안에 있도록 하여 이미 증명한 초한 재귀 정리만 쓴다. (2)의 (i), (iii), (iv)는 V_α 의 정의(defValphas)의 세 식에, (ii)는 Valphabasicprops 에, (4)의 (ii)의 앞 문장은 valphalowerrank 에, (4)의 (iii)은 rank 의 정의에 대응한다. 기초의 공리에서 모든 집합이 어떤 단계의 부분집합이라는 것(foundation.tex)과 그 역에 해당하는 명제(zfminusregularityfoundation)가 (5)에 대응한다."
  - ref: stacks-project-sets
    loc: "The hierarchy of sets, 태그 000B, sets.tex:117–143"
    checked: original
    note: "출처는 V_α 를 0, 다음 서수, 극한 서수로 나누어 정의한다. 이 항목의 (2)가 그 세 식의 M 안에서의 꼴이다. 모든 집합이 어떤 V_α 의 원소라는 것이 기초의 공리와 동치라는 말은 (5)에 대응한다. 출처의 rank 는 S 가 V_{α+1} 의 원소인 가장 작은 α 이다."
  - ref: open-logic-project-text
    loc: "The Tarski–Scott Trick, content/set-theory/choice/tarskiscott.tex:33–72"
    checked: original
    note: "글의 스콧의 요령 문단의 근거이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
추이적 집합과 소속 관계 $\in_M$은 [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 것이고, 정초 관계는 [[well-founded-relation|정초 관계]]의 것이며, 높이는 [[height-function-of-a-well-founded-relation|정초 관계의 높이]]의 것이다. 정렬집합 $(W, \preceq)$와 그 다음 원소, 극한 원소는 [[well-ordered-set|정렬집합]]의 것이고, "짧다"는 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 것이다. $H(\mathscr{P}(M))_{\prec \alpha}$는 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이다.

$M$을 추이적 집합, $(W, \preceq)$를 정렬집합이라 하자. 다음이 성립한다.

1. (단계) 함수 $v : W \to \mathscr{P}(M)$으로서 모든 $a \in W$에서
   $$
   \begin{aligned}
   v(a) = \{&x \in M : x \subseteq v(b) \\
   &\text{인 } b \in W_{\prec a} \text{가 있다}\}
   \end{aligned}
   $$
   인 것이 정확히 하나 있다. 이 $v$를 $W$를 따라 만든 $M$의 **누적 위계**(cumulative hierarchy)라 하고 $v(a)$를 그 **단계**(stage)라 한다.
2. (단계의 모양) $a, b \in W$라 하자.
   - (i) $W \ne \emptyset$이면 $v(\min W) = \emptyset$이다.
   - (ii) $a \preceq b$이면 $v(a) \subseteq v(b)$이다. 모든 $v(a)$는 추이적 집합이다.
   - (iii) $c$가 $a$의 다음 원소이면 $v(c) = M \cap \mathscr{P}(v(a))$이다.
   - (iv) $a$가 극한 원소이면 $v(a) = \bigcup \{v(b) : b \in W_{\prec a}\}$이다.
3. (단계들이 채우는 부분) $N = \bigcup \{v(a) : a \in W\}$는 추이적 집합이고 $\in_N$은 정초이다. 여기에는 $\in_M$이 정초라는 가정이 없다.
4. (높이) $\in_M$이 정초라 하고 $\rho : M \to H(\mathscr{P}(M))$을 그 높이 함수, $H = H(\mathscr{P}(M))$이라 하자.
   - (i) 모든 $a \in W$에서 $v(a)$는 $H_{\prec \rho(x)}$가 $W_{\prec a}$보다 짧은 $x \in M$ 전체의 집합이다.
   - (ii) $W = H$이면 모든 $\alpha \in H$에서 $v(\alpha) = \{x \in M : \rho(x) \prec \alpha\}$이다. $v(\theta) = M$인 $\theta \in H$가 있고, 그 가운데 가장 작은 것은 $\rho(M) = H_{\prec \theta}$인 $\theta$이다.
   - (iii) $W = H$이고 $x \in M$이면 $\rho(x)$는 $x \subseteq v(\alpha)$인 $\alpha \in H$ 가운데 가장 작은 것이다.
5. (정초의 판정) $\in_M$이 정초인 것은 정확히 어떤 정렬집합 $W$를 따라 만든 $M$의 누적 위계에서 $\bigcup \{v(a) : a \in W\} = M$일 때이다.
:::

:::english
Let $M$ be a transitive set and $(W, \preceq)$ a well-ordered set.

1. There is exactly one function $v : W \to \mathscr{P}(M)$ such that $v(a) = \{x \in M : x \subseteq v(b) \text{ for some } b \in W_{\prec a}\}$ for all $a \in W$. It is called the **cumulative hierarchy** of $M$ along $W$, and the sets $v(a)$ are its **stages**.
2. (i) If $W \ne \emptyset$, then $v(\min W) = \emptyset$. (ii) If $a \preceq b$, then $v(a) \subseteq v(b)$, and every $v(a)$ is transitive. (iii) If $c$ is the successor of $a$, then $v(c) = M \cap \mathscr{P}(v(a))$. (iv) If $a$ is a limit element, then $v(a) = \bigcup \{v(b) : b \in W_{\prec a}\}$.
3. The set $N = \bigcup \{v(a) : a \in W\}$ is transitive and $\in_N$ is well-founded, without assuming that $\in_M$ is.
4. Let $\in_M$ be well-founded with rank function $\rho : M \to H$, where $H = H(\mathscr{P}(M))$. (i) For $a \in W$, $v(a)$ consists of those $x \in M$ for which $H_{\prec \rho(x)}$ is shorter than $W_{\prec a}$. (ii) If $W = H$, then $v(\alpha) = \{x \in M : \rho(x) \prec \alpha\}$ for all $\alpha \in H$. There is $\theta \in H$ with $v(\theta) = M$, and the least one satisfies $\rho(M) = H_{\prec \theta}$. (iii) If $W = H$ and $x \in M$, then $\rho(x)$ is the least $\alpha \in H$ with $x \subseteq v(\alpha)$.
5. The relation $\in_M$ is well-founded if and only if $\bigcup \{v(a) : a \in W\} = M$ for the cumulative hierarchy of $M$ along some well-ordered set $W$.
:::

## 직관

집합을 만들어 가는 과정을 떠올려 봅시다. 처음에는 아무것도 없습니다. 다음 단계에서는 이미 있는 것들로 만들 수 있는 집합을 모두 만듭니다. 처음에 있는 것이 없으므로 만들 수 있는 것은 $\emptyset$뿐입니다. 그다음에는 $\emptyset$을 원소로 쓸 수 있으니 $\emptyset$과 $\{\emptyset\}$이 생깁니다. 이 일을 정렬집합의 차례를 따라 되풀이하는 것이 누적 위계입니다. 앞 단계의 부분집합이면 다음 단계의 원소가 됩니다.

교재에서는 이 단계를 모든 서수에 대하여 $V_0 = \emptyset$, $V_{\alpha + 1} = \mathscr{P}(V_\alpha)$, 극한에서는 합집합으로 정합니다. 단계의 값이 되는 집합들이 미리 어느 집합 안에 있다고 할 수 없으므로 이 재귀에는 치환 공리가 쓰입니다. 이 항목은 추이적 집합 $M$을 먼저 정하고 각 단계에서 $M$의 원소만 모읍니다. 그러면 단계는 모두 $M$의 부분집합이고, 값이 $\mathscr{P}(M)$ 안에 있는 함수를 만드는 일이 되어 [[transfinite-recursion-theorem|초한 재귀 정리]]로 충분합니다. $M$이 추이적 집합이므로 $x$의 원소를 말할 때 $M$ 밖으로 나갈 일이 없습니다.

어떤 집합이 처음 만들어지는 때는 그 원소가 모두 만들어진 바로 다음입니다. 이것은 높이의 정의와 같은 말입니다. (4)는 단계 $v(\alpha)$에 드는 것이 높이가 $\alpha$보다 작은 것과 같다고 말합니다. $x \in x$인 집합이나 원소를 따라 끝없이 내려가는 집합이 $M$에 있다면, 그런 것은 어느 단계에도 나타나지 않습니다. (5)에 의해 단계들이 $M$을 다 채우는지가 곧 $\in_M$이 정초인지를 말해 줍니다.

높이는 너무 큰 모임에서 집합을 골라내는 데에도 쓰입니다. 어떤 집합 $A$와 크기가 같은 집합을 모두 모으면 집합이 되지 않는 일이 생깁니다. 그 가운데 높이가 가장 작은 것만 모으면 한 단계 안에 들어가므로 집합이 됩니다. Open Logic Project 의 책은 이것을 타르스키와 스콧의 요령이라 부르고, 모든 집합이 어떤 단계에 나타난다는 것을 써서 정당화합니다. 이 강의가 $X$의 부분집합 위의 정렬만 모아 $H(X)$를 만든 것도 너무 큰 모임을 피하는 방법이지만, 높이가 아니라 집합 $X$로 범위를 정했다는 점이 다릅니다.

## 증명

:::idea
(1)은 초한 재귀 정리입니다. (4)는 "$x$의 모든 원소의 높이가 $W_{\prec b}$보다 짧다"를 "$x$의 높이가 $W_{\prec b}$보다 길지 않다"로 바꾸는 높이의 비교를 써서 $a$에 대한 초한 귀납법으로 보입니다.
:::

:::proof
"높이 (n)"은 [[height-function-of-a-well-founded-relation|정초 관계의 높이]]의 번호이고 "비교 (n)"은 [[comparison-of-well-ordered-sets|정렬집합의 비교 정리]]의 번호이다. $x \in M$이면 $M$이 추이적 집합이므로 $x \subseteq M$이고, [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 (1)에 의해 $\operatorname{pred}_{\in_M}(x) = x$이다.

**1의 증명.** $W$의 시작 마디에서 $\mathscr{P}(M)$으로의 함수 $h$에 대하여

$$
\begin{aligned}
G(h) = \{&x \in M : x \subseteq h(b) \\
&\text{인 } b \in \operatorname{dom} h \text{가 있다}\}
\end{aligned}
$$

로 두면 $G$의 값은 $\mathscr{P}(M)$의 원소이다. 진술의 식은 $v(a) = G(v|_{W_{\prec a}})$이므로 [[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 그런 $v$가 정확히 하나 있다.

**2의 증명.** (i) $W_{\prec \min W} = \emptyset$이므로 조건을 만족하는 $b$가 없다.

(ii) $a \preceq b$이면 $W_{\prec a} \subseteq W_{\prec b}$이므로 $v(a) \subseteq v(b)$이다. $x \in v(a)$이면 $x \subseteq v(b)$인 $b \prec a$가 있고 $v(b) \subseteq v(a)$이므로 $x \subseteq v(a)$이다. $x$는 $M$의 원소이므로 집합이고, $v(a)$는 추이적 집합이다.

(iii) $W_{\prec c} = W_{\preceq a}$이다. $x \in M$이고 $x \subseteq v(b)$, $b \preceq a$이면 (ii)에 의해 $x \subseteq v(a)$이다. 거꾸로 $x \in M$이고 $x \subseteq v(a)$이면 $a \prec c$이므로 $x \in v(c)$이다.

(iv) $b \prec a$이면 (ii)에 의해 $v(b) \subseteq v(a)$이므로 $\supseteq$이다. $x \in v(a)$이면 $x \subseteq v(b)$인 $b \prec a$가 있다. $a$가 극한 원소이므로 $b$는 $W_{\prec a}$의 최대 원소가 아니고, $b \prec c \prec a$인 $c$가 있다. $x \subseteq v(b)$이고 $b \prec c$이므로 $x \in v(c)$이다.

**3의 증명.** $N$은 추이적 집합 $v(a)$들로 된 $M$의 집합족의 합집합이므로 추이적 집합이다. $A \subseteq N$이고 $A \ne \emptyset$이라 하자. $A \cap v(a) \ne \emptyset$인 $a \in W$가 있으므로 그 가운데 가장 작은 $a$를 잡고, $x \in A \cap v(a)$를 하나 잡자. $x \subseteq v(b)$인 $b \prec a$가 있고 $a$의 최소성에 의해 $A \cap v(b) = \emptyset$이므로 $y \in x$인 $y \in A$는 없다. 따라서 $x$는 $A$의 $\in_N$-극소 원소이다.

**4의 증명.** (i) $P$를 (i)이 성립하는 $a \in W$ 전체의 집합이라 하고 $W_{\prec a} \subseteq P$라 하자. $x \in M$이고 $b \prec a$라 하자. $b \in P$이므로 $x \subseteq v(b)$인 것은 정확히 모든 $y \in x = \operatorname{pred}_{\in_M}(x)$에서 $H_{\prec \rho(y)}$가 $W_{\prec b}$보다 짧을 때이고, 높이 (4)의 (i)에 의해 이것은 정확히 $W_{\prec b}$가 $H_{\prec \rho(x)}$보다 짧지 않을 때이다. 따라서 $x \in v(a)$인 것은 정확히

$$
\begin{gathered}
W_{\prec b} \text{가 } H_{\prec \rho(x)} \text{보다} \\
\text{짧지 않은 } b \prec a \text{가 있을 때}
\end{gathered}
$$

이다. 이 조건이 $H_{\prec \rho(x)}$가 $W_{\prec a}$보다 짧다는 것과 같음을 보이자. 그런 $b$가 있으면 $H_{\prec \rho(x)}$는 $W_{\prec b}$와 순서동형이거나 그보다 짧고, 비교 (4)의 (v)에 의해 $W_{\prec b}$는 $W_{\prec a}$보다 짧으므로 $H_{\prec \rho(x)}$는 $W_{\prec a}$보다 짧다. 거꾸로 $H_{\prec \rho(x)}$가 $W_{\prec a}$보다 짧으면 $H_{\prec \rho(x)}$와 $(W_{\prec a})_{\prec b} = W_{\prec b}$가 순서동형인 $b \prec a$가 있고, 비교 (4)의 (iv)에 의해 $W_{\prec b}$는 $H_{\prec \rho(x)}$보다 짧지 않다. 따라서 $a \in P$이고, [[transfinite-induction|초한 귀납법]]의 (1)에 의해 $P = W$이다.

(ii) $\alpha, \beta \in H$이면 [[order-type-in-a-hartogs-set|순서형과 서수]]의 (2)와 (3)에 의해 $H_{\prec \beta}$가 $H_{\prec \alpha}$보다 짧은 것은 정확히 $\beta \prec \alpha$일 때이다. (i)을 $W = H$에 쓰면 첫 식이 나온다. 높이 (3)의 $\theta$, 곧 $\rho(M) = H_{\prec \theta}$인 $\theta$를 잡으면 모든 $x \in M$에서 $\rho(x) \prec \theta$이므로 $v(\theta) = M$이다. $v(\alpha) = M$이면 모든 $x \in M$에서 $\rho(x) \prec \alpha$이므로 $H_{\prec \theta} = \rho(M) \subseteq H_{\prec \alpha}$이고, [[initial-segments-of-well-ordered-sets|정렬집합의 시작 마디]]의 (2)에 의해 $\theta \preceq \alpha$이다.

(iii) (ii)에 의해 $x \subseteq v(\alpha)$인 것은 정확히 모든 $y \in x$에서 $\rho(y) \prec \alpha$일 때이고, 높이 (2)에 의해 이것은 정확히 $\rho(x) \preceq \alpha$일 때이다.

**5의 증명.** $\in_M$이 정초이면 $W = H(\mathscr{P}(M))$이 (4)의 (ii)에 의해 조건을 만족한다. 거꾸로 그런 $W$가 있으면 (3)의 $N$이 $M$이므로 $\in_M$은 정초이다.
:::

## 예시와 반례

:::example[원소가 다섯인 추이적 집합의 단계]
$\nu_0 = \emptyset$, $\nu_1 = \{\emptyset\}$, $\nu_2 = \{\emptyset, \{\emptyset\}\}$이고 $s = \{\{\emptyset\}\}$, $t = \{s\}$라 하고 $M = \{\nu_0, \nu_1, \nu_2, s, t\}$로 둡시다. $M$의 원소는 모두 $M$의 부분집합이므로 $M$은 추이적 집합입니다. $W = \{0, 1, 2, 3, 4\}$에 보통의 순서를 주면 단계는 다음과 같습니다.

$$
\begin{aligned}
v(0) &= \emptyset, \\
v(1) &= \{\nu_0\}, \\
v(2) &= \{\nu_0, \nu_1\}, \\
v(3) &= \{\nu_0, \nu_1, \nu_2, s\}, \\
v(4) &= M
\end{aligned}
$$

$\nu_2$와 $s$는 서로 다른 집합이지만 둘 다 $v(3)$에 처음 나타나고, 높이는 둘 다 $2$에 해당하는 유한 서수입니다. $\{\nu_0, \nu_1, s\}$는 $v(3)$의 부분집합이지만 $M$의 원소가 아니므로 $v(4)$에 들지 않습니다.
:::

:::example[줄이 모자라면 앞부분만 나온다]
앞의 $M$에서 $W = \{0, 1, 2\}$로 두면 $\bigcup \{v(a) : a \in W\} = v(2) = \{\nu_0, \nu_1\}$입니다. $\in_M$은 정초이지만 단계들이 $M$을 채우지 못했습니다. (5)는 충분히 긴 $W$가 있다는 것이고, 모든 $W$가 그렇다는 것이 아닙니다. $W = \emptyset$이면 단계가 하나도 없고 합집합은 $\emptyset$입니다.
:::

:::counterexample[자기를 원소로 갖는 집합이 있다면]
이 사이트는 $q = \{q\}$인 집합 $q$가 없다고도 있다고도 정하지 않았습니다. 그런 $q$가 있다고 가정해 봅시다. $M = \{q\}$는 $q$ 자신이고 추이적 집합입니다. 어느 정렬집합 $W$를 따라 만들어도 모든 단계는 $\emptyset$입니다. 처음으로 $q \in v(a)$가 되는 $a$가 있다면 $q \subseteq v(b)$인 $b \prec a$가 있고, $q \in q$이므로 $q \in v(b)$가 되기 때문입니다. $\in_M = \{(q, q)\}$는 정초가 아니므로 (5)와 맞습니다.
:::

## 확인 질문

:::check[$v(a) = v(c)$이고 $c$가 $a$의 다음 원소이면 그 뒤의 단계는 어떻게 되는가?]
더 커지지 않습니다. $a \preceq d$인 모든 $d$에서 $v(d) = v(a)$임을 초한 귀납법으로 볼 수 있습니다. $a \prec d$이고 $d$ 앞의 단계가 모두 $v(a)$에 포함되면 $v(d)$의 원소는 $v(a)$의 부분집합인 $M$의 원소이고, 그것은 $v(c) = v(a)$에 속합니다. 따라서 $\in_M$이 정초이고 $W = H(\mathscr{P}(M))$이면 이때 $v(a) = M$입니다.
:::

:::check[$x \in M$, $y \in M$이고 $x \subseteq y$, $y \in v(a)$이면 $x \in v(a)$인가?]
그렇습니다. $y \subseteq v(b)$인 $b \prec a$가 있고 $x \subseteq y$이므로 $x \subseteq v(b)$입니다. 단계는 원소의 원소뿐 아니라 원소의 부분집합 가운데 $M$에 드는 것도 모두 갖습니다.
:::
