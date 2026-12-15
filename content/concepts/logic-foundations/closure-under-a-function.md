---
title: 함수에 대해 닫힌 가장 작은 부분집합
title_en: Closure of a Set under a Function
aliases: [함수에 대한 닫힘, f 에 대해 닫혀 있다, closure under a function, f-closed set]
kind: definition
field: logic-foundations
msc: ["03E20"]
level: intro
summary: 집합 X 위의 함수 f 와 X 의 부분집합 B 에 대해, B 를 포함하고 f 에 대해 닫힌 X 의 부분집합 전체의 교집합을 f 에 대한 B 의 닫힘이라 한다. 이것은 B 를 포함하고 f 에 대해 닫힌 가장 작은 부분집합이며, B 와 닫힘의 f 에 의한 상의 합집합과 같고, B 에 f 를 되풀이해 적용한 집합들의 합집합과도 같다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, function, image-and-preimage, family-of-sets, mathematical-induction, recursion-theorem]
sources:
  - ref: open-logic-project-text
    loc: "Dedekind Algebras, Definition Closure 와 Lemma closureproperties, content/sets-functions-relations/infinite/dedekind-algebra.tex:41–77; Appendix: Proving Schröder-Bernstein, Lemma Closureprops, content/sets-functions-relations/infinite/card-sb.tex:23–47; Introduction 절, closed 의 Definition 과 설명, content/sets-functions-relations/inductive-defs-proofs/introduction.tex:27–37; Appendix: Closure, Comprehension, and Intersection, content/set-theory/z/arbintersections.tex:14–61"
    checked: original
    note: "출처는 X 가 f-closed 인 것을 '모든 x ∈ X 에서 f(x) ∈ X' 로 정의하고, 원소 o 에 대해 o 를 원소로 갖는 f-closed 집합 전체의 교집합을 o 의 닫힘으로 정의한 뒤(dedekind-algebra.tex:41–46) 이것이 o 를 포함하고 f-closed 이며 그런 집합 가운데 가장 작다는 것을 증명한다(53–77행). card-sb.tex:27–30 은 같은 꼴로 집합 B 를 포함하는 f-closed 집합 전체의 교집합 Clo_f(B) 를 정의하고, 같은 세 성질(35–43행)의 증명을 'Exactly as in' 으로 앞의 증명에 넘긴다(45–47행). 출처의 교집합은 어떤 집합의 부분집합인지 밝히지 않은 모든 f-closed 집합에 걸치고, 그 모임이 비어 있지 않다는 것만 ran f ∪ {o} 로 보인다(64–65행). 출처의 다른 절 arbintersections.tex:14–61 은 이 정의가 소박한 내포 공리에 기대는 것처럼 보인다고 짚고, 분리 공리로 Clo_f(o) = {x ∈ ran f ∪ {o} : o 를 포함하는 f-closed 집합 X 마다 x ∈ X} 로 다시 정의한다. 이 항목은 f 의 정의역 X 의 집합족 안에서 교집합을 취하므로 교집합이 X 의 부분집합으로 정해진다. 이 항목의 (1)–(3)이 출처의 세 성질이다. 기호 Clo_f(B) 는 출처 card-sb.tex 의 것을 따랐다. 출처는 정의 앞에서 자연수를 0 을 포함하고 다음 수 함수에 대해 닫힌 가장 작은 집합으로 설명하는데(dedekind-algebra.tex:16–38), 예 '자연수에서 다음 수로 가는 함수'의 마지막 문장(Clo_f({1}) = ℕ)이 같은 발상을 1 에서 시작하는 자연수로 한 것이다. 출처 introduction.tex:27–37 은 '함수 f 에 대해 닫혀 있다'를 같은 꼴로 정의하고, 자연수가 다음 수 함수 x + 1 에 대해 닫혀 있지만 앞 수 함수 x − 1 에 대해서는 0 때문에 닫혀 있지 않다는 예를 든다. 예시 '자연수에서 다음 수로 가는 함수'와 같은 대상이다."
  - ref: sep-settheory-early
    loc: "2. Consolidation 절, 'Meanwhile, other authors were exploring' 로 시작하는 문단(Dedekind's contribution (1888) 의 문장), sep-early.txt:437–465"
    checked: original
    note: "출처는 데데킨트가 1888년의 저작에서 자연수 N 을 함수 φ 에 대한 {1} 의 '사슬', 곧 φ 에 대한 {1} 의 가장 작은 닫힘으로 특징지었고, 일반적으로 함수 γ 에 대한 집합 A 의 사슬 γ_o(A) 를 생각해 그 이론으로 칸토어–베른슈타인 정리를 증명했으며, 그 이론을 뒤에 체르멜로가 일반화했다고 적는다. '역사와 맥락'이 이 문단을 옮긴 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$X$가 [[set|집합]]이고 $f : X \to X$가 [[function|함수]]라 하자. $X$의 부분집합 $S$의 $f$에 의한 상 $f(S)$는 [[image-and-preimage|상과 역상]]의 것이고, $X$의 집합족과 그 교집합은 [[family-of-sets|집합족]]의 것이다.

**닫혀 있다.** $X$의 부분집합 $S$가 **$f$에 대해 닫혀 있다**(closed under $f$)는 것은 $f(S) \subseteq S$, 곧 모든 $x \in S$에 대하여 $f(x) \in S$라는 것이다.

**닫힘.** $B$가 $X$의 부분집합일 때, $B$를 포함하고 $f$에 대해 닫힌 $X$의 부분집합 전체의 교집합
$$
\begin{aligned}
\operatorname{Clo}_f(B) = \bigcap \{&S \in \mathscr{P}(X) : B \subseteq S, \\
&f(S) \subseteq S\}
\end{aligned}
$$
를 **$f$에 대한 $B$의 닫힘**(closure of $B$ under $f$)이라 한다. 교집합을 취하는 $\{S \in \mathscr{P}(X) : \dots\}$는 $X$의 집합족이고, $X$ 자신이 그 원소이므로($B \subseteq X$이고 $f(X) \subseteq X$) 빈 집합족이 아니다. $X$는 $f$의 정의역이므로 $\operatorname{Clo}_f(B)$는 $f$와 $B$만으로 정해진다.

다음이 성립한다. 아래에서 $B$, $B'$, $T$는 $X$의 부분집합이다.

1. $B \subseteq \operatorname{Clo}_f(B) \subseteq X$이다.
2. $\operatorname{Clo}_f(B)$는 $f$에 대해 닫혀 있다.
3. (가장 작다) $T$가 $f$에 대해 닫혀 있고 $B \subseteq T$이면 $\operatorname{Clo}_f(B) \subseteq T$이다. 따라서 $\operatorname{Clo}_f(B)$는 $B$를 포함하고 $f$에 대해 닫힌 $X$의 부분집합 가운데 다른 모든 것의 부분집합인 것이고, 그런 부분집합은 하나뿐이다.
4. $\operatorname{Clo}_f(B) = B \cup f(\operatorname{Clo}_f(B))$이다. 특히 $x \in \operatorname{Clo}_f(B)$이고 $x \notin B$이면 $x = f(y)$인 $y \in \operatorname{Clo}_f(B)$가 있다.
5. (i) $B \subseteq B'$이면 $\operatorname{Clo}_f(B) \subseteq \operatorname{Clo}_f(B')$이다. (ii) $B$가 $f$에 대해 닫혀 있는 것은 정확히 $\operatorname{Clo}_f(B) = B$일 때이다. 특히 $\operatorname{Clo}_f(\emptyset) = \emptyset$이고 $\operatorname{Clo}_f(\operatorname{Clo}_f(B)) = \operatorname{Clo}_f(B)$이다.
6. (되풀이해 적용하기) [[recursion-theorem|재귀 정리]]를 집합 $\mathscr{P}(X)$와 그 원소 $B$, 함수 $g(n, S) = f(S)$에 써서, $\mathbb{N}$에서 $\mathscr{P}(X)$로의 함수로서 $n$에서의 값을 $B_n$이라 쓸 때
   $$
   \begin{gathered}
   B_1 = B, \\
   B_{n+1} = f(B_n)
   \end{gathered}
   $$
   인 것을 정하면
   $$\operatorname{Clo}_f(B) = \bigcup \{B_n : n \in \mathbb{N}\}$$
   이다. 곧 $x \in \operatorname{Clo}_f(B)$인 것은 정확히 $x \in B_n$인 자연수 $n$이 있을 때이다.
:::

:::english
Let $X$ be a set and $f : X \to X$ a function. A subset $S$ of $X$ is **closed under $f$** if $f(S) \subseteq S$, i.e. $f(x) \in S$ for all $x \in S$. For $B \subseteq X$, the **closure of $B$ under $f$** is the intersection
$$
\begin{aligned}
\operatorname{Clo}_f(B) = \bigcap \{&S \in \mathscr{P}(X) : B \subseteq S, \\
&f(S) \subseteq S\}
\end{aligned}
$$
of the family of all subsets of $X$ containing $B$ and closed under $f$; this family contains $X$, so it is nonempty. Then:

1. $B \subseteq \operatorname{Clo}_f(B) \subseteq X$.
2. $\operatorname{Clo}_f(B)$ is closed under $f$.
3. (Smallest) If $T$ is closed under $f$ and $B \subseteq T$, then $\operatorname{Clo}_f(B) \subseteq T$; hence $\operatorname{Clo}_f(B)$ is the unique subset containing $B$, closed under $f$, and contained in every other such subset.
4. $\operatorname{Clo}_f(B) = B \cup f(\operatorname{Clo}_f(B))$. In particular, if $x \in \operatorname{Clo}_f(B)$ and $x \notin B$, then $x = f(y)$ for some $y \in \operatorname{Clo}_f(B)$.
5. (i) If $B \subseteq B'$, then $\operatorname{Clo}_f(B) \subseteq \operatorname{Clo}_f(B')$. (ii) $B$ is closed under $f$ exactly when $\operatorname{Clo}_f(B) = B$; in particular $\operatorname{Clo}_f(\emptyset) = \emptyset$ and $\operatorname{Clo}_f(\operatorname{Clo}_f(B)) = \operatorname{Clo}_f(B)$.
6. (Iteration) If $B_1 = B$ and $B_{n+1} = f(B_n)$, defined by the recursion theorem on the set $\mathscr{P}(X)$, then $\operatorname{Clo}_f(B) = \bigcup \{B_n : n \in \mathbb{N}\}$.
:::

## 직관

$f$에 대해 닫힌 집합은 "$f$를 적용해도 밖으로 나가지 않는 집합"입니다. $B$에서 출발해 $f$를 거듭 적용해 닿는 원소를 모두 모으면 이런 집합이 되리라고 기대할 수 있고, (6)이 바로 그 말입니다. $B$, $f(B)$, $f(f(B))$, …를 모두 합친 것이 닫힘입니다.

정의는 이 "거듭 적용"을 쓰지 않고 위에서 내려옵니다. $B$를 포함하는 닫힌 집합은 많습니다($X$ 자신도 그렇습니다). 그것들 모두에 공통으로 들어 있는 원소만 남기면, 남은 것도 닫혀 있고 $B$를 포함하며 그 가운데 가장 작습니다. 이렇게 정하면 자연수나 재귀가 필요 없고 교집합 하나로 끝납니다. 칸토어–베른슈타인 정리의 증명이 이 정의를 쓰는 까닭이 이것입니다.

(4)는 닫힘의 원소가 두 종류뿐이라는 것입니다. 처음부터 $B$에 있던 원소이거나, 닫힘의 다른 원소에 $f$를 적용해 얻은 원소입니다. 둘 다 아닌 원소가 있다면 그것을 빼도 여전히 $B$를 포함하는 닫힌 집합이 남아 "가장 작다"와 어긋납니다.

$f$를 $B$에 한 번 적용한 $B \cup f(B)$는 일반적으로 닫혀 있지 않습니다. 새로 들어온 원소에 다시 $f$를 적용해야 하기 때문입니다. 아래 반례가 그런 경우입니다.

## 성질의 증명

:::proof
정의에서 교집합을 취하는 집합족, 곧 $B$를 포함하고 $f$에 대해 닫힌 $X$의 부분집합 전체의 집합을 $\mathcal{K}$라 쓰자. 정의에 의해 $\operatorname{Clo}_f(B) = \bigcap \mathcal{K}$이다.

**(1)** $\mathcal{K}$의 모든 원소 $S$에 대하여 $B \subseteq S$이므로 [[family-of-sets|집합족]]의 (2)(ii)에 의해 $B \subseteq \bigcap \mathcal{K}$이다. $\bigcap \mathcal{K}$는 $X$의 집합족의 교집합이므로 $X$의 부분집합이다.

**(2)** $x \in \operatorname{Clo}_f(B)$라 하자. $\mathcal{K}$의 아무 원소 $S$를 잡으면 교집합의 정의에 의해 $x \in S$이고, $f(S) \subseteq S$이므로 $f(x) \in S$이다. $S$가 $\mathcal{K}$의 아무 원소였으므로, 또 $f(x) \in X$이므로 $f(x) \in \bigcap \mathcal{K}$이다.

**(3)** $T$가 $f$에 대해 닫혀 있고 $B \subseteq T$이면 $T \in \mathcal{K}$이므로 집합족의 (1)에 의해 $\bigcap \mathcal{K} \subseteq T$이다. 이제 $U$가 $B$를 포함하고 $f$에 대해 닫혀 있으며 그런 모든 부분집합의 부분집합이라 하자. $\operatorname{Clo}_f(B)$는 (1), (2)에 의해 그런 부분집합이므로 $U \subseteq \operatorname{Clo}_f(B)$이고, 방금 보인 것을 $T = U$에 쓰면 $\operatorname{Clo}_f(B) \subseteq U$이다. 따라서 $U = \operatorname{Clo}_f(B)$이다.

**(4)** $K = \operatorname{Clo}_f(B)$라 쓰자. (1)에 의해 $B \subseteq K$이고 (2)에 의해 $f(K) \subseteq K$이므로 $B \cup f(K) \subseteq K$이다.

거꾸로 $T = B \cup f(K)$라 하자. $T$는 $X$의 부분집합이고 $B \subseteq T$이다. 방금 보인 $T \subseteq K$에서, $x \in T$이면 $x \in K$이므로 $f(x) \in f(K) \subseteq T$이다. 곧 $T$는 $f$에 대해 닫혀 있다. (3)에 의해 $K \subseteq T$이다. 따라서 $K = B \cup f(K)$이다.

$x \in K$이고 $x \notin B$이면 $x \in f(K)$이므로 상의 정의에 의해 $x = f(y)$인 $y \in K$가 있다.

**(5)** (i) $B \subseteq B'$이면 $\operatorname{Clo}_f(B')$는 (1), (2)에 의해 $f$에 대해 닫혀 있고 $B \subseteq B' \subseteq \operatorname{Clo}_f(B')$이므로, (3)에 의해 $\operatorname{Clo}_f(B) \subseteq \operatorname{Clo}_f(B')$이다.

(ii) $B$가 $f$에 대해 닫혀 있으면 (3)을 $T = B$에 써서 $\operatorname{Clo}_f(B) \subseteq B$이고, (1)과 함께 $\operatorname{Clo}_f(B) = B$이다. 거꾸로 $\operatorname{Clo}_f(B) = B$이면 (2)에 의해 $B$는 닫혀 있다. 공집합에는 원소가 없으므로 $f(\emptyset) = \emptyset$이고 $\emptyset$은 닫혀 있다. 따라서 $\operatorname{Clo}_f(\emptyset) = \emptyset$이다. 또 (2)에 의해 $\operatorname{Clo}_f(B)$가 닫혀 있으므로 $\operatorname{Clo}_f(\operatorname{Clo}_f(B)) = \operatorname{Clo}_f(B)$이다.

**(6)** $X$의 부분집합 $S$마다 $f(S)$는 $X$의 부분집합, 곧 $\mathscr{P}(X)$의 원소로 식으로 정해지므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 $g(n, S) = f(S)$는 $\mathbb{N} \times \mathscr{P}(X)$에서 $\mathscr{P}(X)$로의 함수이다. 따라서 재귀 정리가 진술의 함수, 곧 $n$에서의 값이 $B_n$인 함수를 하나로 정한다. 각 $B_n$은 $X$의 부분집합이므로 $\{B_n : n \in \mathbb{N}\}$은 식으로 정한 $X$의 집합족이다. 그 합집합을 $U$라 쓰자. 집합족의 (9)에 의해 $x \in U$인 것은 정확히 $x \in B_n$인 자연수 $n$이 있을 때이다. $K = \operatorname{Clo}_f(B)$라 쓴다.

먼저 모든 자연수 $n$에서 $B_n \subseteq K$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 1$이면 $B_1 = B \subseteq K$이다((1)). $B_n \subseteq K$이면 $x \in B_{n+1} = f(B_n)$은 어떤 $y \in B_n$에 대하여 $x = f(y)$이고, $y \in K$이므로 (2)에 의해 $x \in K$이다. 따라서 $B_{n+1} \subseteq K$이다. 이로써 집합족의 (2)(i)에 의해 $U \subseteq K$이다.

거꾸로 $U$는 $X$의 부분집합이고 $B = B_1 \subseteq U$이다. $x \in U$이면 $x \in B_n$인 $n$이 있고, $f(x) \in f(B_n) = B_{n+1} \subseteq U$이다. 곧 $U$는 $f$에 대해 닫혀 있으므로 (3)에 의해 $K \subseteq U$이다. 따라서 $K = U$이다.
:::

## 예시와 반례

:::example[원소 여섯 개인 집합 위의 함수]
$X = \{1, 2, 3, 4, 5, 6\}$이고 $f : X \to X$를
$$
\begin{gathered}
f(1) = 2,\ f(2) = 4,\ f(3) = 3, \\
f(4) = 2,\ f(5) = 1,\ f(6) = 5
\end{gathered}
$$
로 정합시다. (6)의 $B_n$을 차례로 계산하면 다음과 같습니다.

- $B = \{1\}$: $B_1 = \{1\}$, $B_2 = \{2\}$, $B_3 = \{4\}$, $B_4 = \{2\}$이고 그 뒤로 $\{4\}$와 $\{2\}$가 번갈아 나옵니다. 따라서 $\operatorname{Clo}_f(\{1\}) = \{1, 2, 4\}$입니다.
- $B = \{6\}$: $B_1 = \{6\}$, $B_2 = \{5\}$, $B_3 = \{1\}$, $B_4 = \{2\}$, $B_5 = \{4\}$이고 그 뒤로 $\{2\}$와 $\{4\}$가 번갈아 나옵니다. 따라서 $\operatorname{Clo}_f(\{6\}) = \{1, 2, 4, 5, 6\}$입니다.
- $B = \{3\}$: $f(3) = 3$이므로 $\{3\}$은 닫혀 있고 (5)의 (ii)에 의해 $\operatorname{Clo}_f(\{3\}) = \{3\}$입니다.

$\{1, 2, 4\}$에서 (4)를 확인하면 $f(\{1, 2, 4\}) = \{2, 4\}$이고 $\{1\} \cup \{2, 4\} = \{1, 2, 4\}$입니다. $1$은 $B$에 있던 원소이고 $2 = f(1)$, $4 = f(2)$입니다.
:::

:::example[자연수에서 다음 수로 가는 함수]
$f(n) = n + 1$로 정한 $f : \mathbb{N} \to \mathbb{N}$과 $B = \{3\}$을 생각합시다. (6)의 $B_n$은 귀납법으로 $B_n = \{n + 2\}$입니다($B_1 = \{3\}$이고, $B_n = \{n + 2\}$이면 $B_{n+1} = f(B_n) = \{n + 3\}$). 따라서
$$\operatorname{Clo}_f(\{3\}) = \{n \in \mathbb{N} : n \ge 3\}$$
입니다. $\{n \in \mathbb{N} : n \ge 3\}$은 $\{3\}$을 포함하고 $f$에 대해 닫혀 있으며, $1$이나 $2$를 넣지 않아도 닫혀 있다는 것이 "가장 작다"의 뜻입니다. $B = \{1\}$이면 같은 계산으로 $\operatorname{Clo}_f(\{1\}) = \mathbb{N}$입니다.
:::

:::counterexample[한 번 적용한 것으로 닫히지 않는 경우]
위의 원소 여섯 개인 예에서 $B = \{6\}$이면 $B \cup f(B) = \{5, 6\}$인데 $f(5) = 1 \notin \{5, 6\}$이므로 $\{5, 6\}$은 $f$에 대해 닫혀 있지 않습니다. (4)의 등식 $\operatorname{Clo}_f(B) = B \cup f(\operatorname{Clo}_f(B))$에서 오른쪽의 $f$는 $B$가 아니라 닫힘 전체에 적용한 것입니다. 이 등식을 $\operatorname{Clo}_f(B) = B \cup f(B)$로 읽으면 틀립니다.
:::

:::counterexample[정의역 전체는 닫혀 있지만 부분집합은 아닐 수 있다]
$f(n) = n + 1$로 정한 $f : \mathbb{N} \to \mathbb{N}$에서 $\{1, 2, 3\}$은 $f(3) = 4 \notin \{1, 2, 3\}$이므로 닫혀 있지 않지만, $\mathbb{N}$은 닫혀 있습니다. 어느 부분집합이 닫혀 있는지는 그 부분집합의 원소의 값이 다시 그 부분집합에 드는지로 정해지며, $f$의 공역이 $X$라는 것은 $X$ 자신이 닫혀 있다는 것만 알려 줍니다.
:::

## 역사와 맥락

스탠퍼드 철학 백과사전의 초기 집합론 항목에 따르면, 데데킨트는 1888년의 저작에서 자연수 전체를 함수 $\varphi$에 대한 $\{1\}$의 가장 작은 닫힘으로 특징지었습니다. 그는 일반적으로 함수 $\gamma$에 대한 집합 $A$의 이런 닫힘(그는 "사슬"이라 불렀습니다)을 생각해 그 이론을 전개했고, 그것으로 칸토어–베른슈타인 정리를 증명했습니다. 이 이론은 뒤에 체르멜로가 일반화했다고 같은 항목은 적습니다.

## 확인 질문

:::check[$f(n) = 2n$으로 정한 $f : \mathbb{N} \to \mathbb{N}$에서 $\operatorname{Clo}_f(\{1\})$은 무엇인가?]
(6)의 $B_n$은 귀납법으로 $B_n = \{2^{n-1}\}$입니다($B_1 = \{1\}$이고, $B_n = \{2^{n-1}\}$이면 $B_{n+1} = \{2 \cdot 2^{n-1}\} = \{2^n\}$). 따라서 $\operatorname{Clo}_f(\{1\}) = \{1, 2, 4, 8, \dots\}$, 곧 $2^{k}$ ($k \ge 0$인 정수) 꼴인 자연수 전체의 집합입니다.
:::

:::check[$S$와 $T$가 $f$에 대해 닫혀 있으면 $S \cap T$도 닫혀 있는가?]
그렇습니다. $x \in S \cap T$이면 $x \in S$이므로 $f(x) \in S$이고, $x \in T$이므로 $f(x) \in T$입니다. 따라서 $f(x) \in S \cap T$입니다. 닫힘의 정의가 닫힌 집합들의 교집합을 취하는 것은 이 성질을 여러 개의 집합으로 넓힌 것입니다(증명의 (2)).
:::

:::check[$\operatorname{Clo}_f(B) = X$이면 $B = X$인가?]
아닙니다. 위의 예 '자연수에서 다음 수로 가는 함수'에서 $\operatorname{Clo}_f(\{1\}) = \mathbb{N}$이지만 $\{1\} \ne \mathbb{N}$입니다.
:::
