---
title: 칸토어–베른슈타인 정리
title_en: Cantor–Bernstein Theorem
aliases: [칸토어-베른슈타인-슈뢰더 정리, 슈뢰더–베른슈타인 정리, Cantor-Bernstein-Schröder theorem, Schröder-Bernstein theorem]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: A 에서 B 로의 단사와 B 에서 A 로의 단사가 모두 있으면 A 에서 B 로의 전단사가 있다. 함수에 대한 닫힘 하나로 그 전단사를 명시적으로 만들고, 그 전에 A ⊆ B ⊆ C 이고 A 와 C 의 크기가 같으면 B 도 같은 크기라는 보조정리를 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, function-composition, composition-preserves-injectivity-and-surjectivity, image-and-preimage, inverse-function, bijective-iff-inverse-is-a-function, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, properties-of-cardinality-comparison, closure-under-a-function]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "14.4절 The Cantor-Bernstein-Schröder Theorem, Theorem 14.10 과 증명, pp.286–287 (그림으로 하는 설명은 pp.284–286)"
    checked: original
    note: "출처는 정리를 'If |A| ≤ |B| and |B| ≤ |A|, then |A| = |B|. In other words, if there are injections f : A → B and g : B → A, then there is a bijection h : A → B.' 로 진술하고 Cantor-Bernstein-Schröder 정리라 부른다. 증명은 (g ∘ f)⁰ 을 A 위의 항등함수로 두고 (g ∘ f)^k 를 거듭 합성으로 정한 뒤 G = ⋃_{k≥0} (g ∘ f)^k(A − g(B)), W = A − G 로 나누어 h 를 G 위에서 f, W 위에서 g⁻¹ 로 정하고, 단사(세 경우)와 전사를 직접 보인다. 이 항목의 (2)의 h 는 출처의 h 와 같은 함수이다. 출처의 (g ∘ f)^k(A − g(B)) 는 closure-under-a-function 의 (6)에서 B = A − g(B), f 를 g ∘ f 로 둔 B_{k+1} 에 해당하므로, 출처의 G 는 그 (6)에 의해 이 항목의 G = Clo_{g∘f}(A − g(B)) 와 같은 집합이다. 이 항목은 거듭 합성과 무한 합집합 대신 닫힘의 성질로 증명한다. (1)의 보조정리는 출처에 명제로 나오지 않지만, 14.3절 연습문제 4(p.283, 'If A ⊆ B ⊆ C and A and C are countably infinite, then B is countably infinite' 를 증명하거나 반증하라)는 그 특수한 경우를 묻는다."
  - ref: open-logic-project-text
    loc: "Appendix: Proving Schröder-Bernstein, Proposition sbhelper 와 그 증명, 정리의 증명, content/sets-functions-relations/infinite/card-sb.tex:51–101; The Notion of Size, and Schröder-Bernstein, Theorem Schröder-Bernstein, content/sets-functions-relations/size-of-sets/schroder-bernstein.tex:23–42; Hilbert's Hotel 절, content/sets-functions-relations/infinite/hilberts-hotel.tex:25–30; Cardinals as Ordinals 절, content/set-theory/cardinals/cardsasords.tex:107–126"
    checked: original
    note: "이 항목의 증명 경로는 이 출처의 것이다. 출처의 Proposition sbhelper 는 A ⊆ B ⊆ C 이고 |A| = |C| 이면 전단사 f : C → A 에 대해 F = Clo_f(C ∖ B) 위에서 f, 그 밖에서 항등인 g 가 C 에서 B 로의 전단사라는 것을 증명하고(55–83행), 정리는 g ∘ f : A → g[f[A]] 가 전단사이고 g[f[A]] ⊆ g[B] ⊆ A 라는 것에 이 명제를 써서 증명한다(89–101행). 이 항목의 (1)과 (2)가 이 둘이다. 명제의 진술(52행)은 'then \\cardeq{A}{B} and~\\cardeq{}{C}' 로 둘째 식의 앞 집합이 빠져 있고, 증명은 |B| = |C| 와 |A| = |B| 를 보인다. 전사를 보이는 곳(80–82행)에서 출처는 x ∈ F 가 f 의 값이 아니면 F ∖ {x} 가 f 에 대해 닫혀 있고 C ∖ B 를 포함한다는 귀류를 쓴다. 이 항목은 closure-under-a-function 의 (4)로 같은 단계를 한 줄로 한다. schroder-bernstein.tex:23–27 은 정리를 진술하고, 34–42행에서 칸토어가 이 결과를 진술했지만 증명한 것은 다른 사람들이라고 적는다. hilberts-hotel.tex:25–30 은 손님을 방 n 에서 방 n + 1 로 옮겨 첫 방을 비우는데, 예시 '두 단사가 모두 다음 수로 가는 함수일 때'의 함수와 같은 함수이다. cardsasords.tex:107–126 은 정렬 공리와 기수로 슈뢰더–베른슈타인 정리를 다시 증명하고, card-sb.tex 의 증명은 정렬 공리 없이 된다고 적는다."
  - ref: sep-settheory-early
    loc: "2. Consolidation 절, 'Meanwhile, other authors were exploring' 로 시작하는 문단(Dedekind's contribution (1888) 의 문장), sep-early.txt:437–465"
    checked: original
    note: "출처는 이 정리를 'the Cantor-Bernstein theorem' 이라 부르고, 데데킨트가 1888년의 저작에서 함수에 대한 집합의 '사슬'(이 사이트의 닫힘) 이론으로 이 정리를 증명했다고 적는다. 이 사이트는 이 출처의 이름을 따랐다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
$A$, $B$가 [[set|집합]]일 때, $|A| \le |B|$이고 $|B| \le |A|$이면 $|A| = |B|$이다([[comparing-cardinalities|크기의 비교]], [[equal-cardinality|크기가 같다는 정의]]). 곧 $A$에서 $B$로의 단사와 $B$에서 $A$로의 단사가 모두 있으면 $A$에서 $B$로의 전단사가 있다. 이것을 **칸토어–베른슈타인 정리**(Cantor–Bernstein theorem)라 한다.

$f(S)$는 [[image-and-preimage|상]], $\operatorname{Clo}_\varphi(S)$는 [[closure-under-a-function|함수에 대한 닫힘]]의 것이다. 다음이 성립한다.

1. (보조정리) $C$가 집합이고 $A \subseteq B \subseteq C$이며 $\varphi : C \to A$가 전단사라 하자. 모든 $x \in C$에서 $\varphi(x) \in A \subseteq C$이므로 같은 집합 $\varphi$를 $C$에서 $C$로의 함수로 보고 $F = \operatorname{Clo}_\varphi(C - B)$라 하자. 그러면
   $$
   \begin{aligned}
   g = {}&\{(x, \varphi(x)) : x \in F\} \\
   &\cup \{(x, x) : x \in C - F\}
   \end{aligned}
   $$
   는 $C$에서 $B$로의 전단사이다. 곧 $x \in F$이면 $g(x) = \varphi(x)$이고, $x \in C - F$이면 $g(x) = x$이다. 따라서 $A \subseteq B \subseteq C$이고 $|A| = |C|$이면 $|C| = |B|$이고 $|A| = |B|$이다.
2. (전단사를 명시하기) $f : A \to B$와 $g : B \to A$가 단사라 하자. $g \circ f : A \to A$를 $A$ 위의 함수로 보고
   $$G = \operatorname{Clo}_{g \circ f}\bigl(A - g(B)\bigr)$$
   라 하자. $x \in A - G$이면 $x \in g(B)$이고 $g(y) = x$인 $y \in B$가 정확히 하나 있다. 이 $y$를 $x$에서의 값으로 하고 $x \in G$에서의 값을 $f(x)$로 하는 함수 $h : A \to B$, 곧
   $$
   \begin{aligned}
   h = {}&\{(x, f(x)) : x \in G\} \\
   &\cup \{(x, y) : x \in A - G,\\
   &\qquad y \in B,\ g(y) = x\}
   \end{aligned}
   $$
   는 $A$에서 $B$로의 전단사이다.
:::

:::english
Let $A$ and $B$ be sets. If $|A| \le |B|$ and $|B| \le |A|$, then $|A| = |B|$; that is, if there are injections $A \to B$ and $B \to A$, then there is a bijection $A \to B$. This is the **Cantor–Bernstein theorem**. Moreover:

1. (Lemma) Let $A \subseteq B \subseteq C$ and let $\varphi : C \to A$ be a bijection, regarded as a function $C \to C$, and let $F = \operatorname{Clo}_\varphi(C - B)$. Then the function $g : C \to B$ with $g(x) = \varphi(x)$ for $x \in F$ and $g(x) = x$ for $x \in C - F$ is a bijection. Hence if $A \subseteq B \subseteq C$ and $|A| = |C|$, then $|C| = |B|$ and $|A| = |B|$.
2. (An explicit bijection) Let $f : A \to B$ and $g : B \to A$ be injections, regard $g \circ f$ as a function $A \to A$, and let $G = \operatorname{Clo}_{g \circ f}(A - g(B))$. For $x \in A - G$ we have $x \in g(B)$, and there is exactly one $y \in B$ with $g(y) = x$. The function $h : A \to B$ with $h(x) = f(x)$ for $x \in G$ and $h(x) = y$, where $g(y) = x$, for $x \in A - G$, is a bijection.
:::

## 직관

$A$에서 $B$로 단사 $f$가 있고 $B$에서 $A$로 단사 $g$가 있다고 합시다. $f$ 하나는 $B$의 원소를 빠뜨릴 수 있고, $g$를 거꾸로 쓰는 것($g$의 값인 원소를 그 원소로 보낸 $B$의 원소로 되돌리는 것)은 $g$의 값이 아닌 $A$의 원소에서 쓸 수 없습니다. 그래서 $A$를 두 부분으로 나누어, 한 부분에서는 $f$로 보내고 나머지에서는 $g$를 거꾸로 써서 보내려 합니다.

$g$를 거꾸로 쓸 수 없는 원소, 곧 $A - g(B)$의 원소는 반드시 $f$로 보내야 합니다. 그런데 $x$를 $f$로 보내면 $f(x)$는 이미 쓰였으므로, $g(f(x))$를 $g$를 거꾸로 써서 보내면 그것도 $f(x)$로 가서 겹칩니다. 그러니 $g(f(x))$도 $f$로 보내야 하고, 같은 까닭으로 $g(f(g(f(x))))$도 그렇습니다. 이렇게 "반드시 $f$로 보내야 하는 원소"를 모은 가장 작은 집합이 $A - g(B)$의 $g \circ f$에 대한 닫힘 $G$이고, 그 밖의 원소는 모두 $g$의 값이므로 $g$를 거꾸로 써서 보낼 수 있습니다. 겹침이 생기지 않는 것은 $G$가 $g \circ f$에 대해 닫혀 있기 때문이고, 빠뜨리는 원소가 없는 것은 $G$가 가장 작아서 $G$의 원소가 $A - g(B)$의 원소이거나 $G$의 원소에 $g \circ f$를 적용한 것이기 때문입니다.

보조정리 (1)은 같은 생각을 $f$가 포함 함수인 경우에 한 것입니다. $C$를 줄여 $B$로 보낼 때, $B$ 밖의 원소($C - B$)와 그것에서 $\varphi$로 닿는 원소들만 $\varphi$로 한 칸씩 옮기고 나머지는 제자리에 둡니다. (2)는 (1)을 $A$ 안의 세 집합 $g(f(A)) \subseteq g(B) \subseteq A$에 쓴 것입니다.

## 증명

:::idea
(1)은 $F$가 $\varphi$에 대해 닫혀 있다는 것으로 단사를, $F$가 $(C - B) \cup \varphi(F)$와 같다는 것으로 전사를 보입니다. (2)는 $g(f(A)) \subseteq g(B) \subseteq A$와 전단사 $g \circ f : A \to g(f(A))$에 (1)을 써서 $A$에서 $g(B)$로의 전단사를 얻고, $g$를 거꾸로 써서 $B$로 옮깁니다. 정리는 (2)에서 바로 나옵니다.
:::

:::hint
(1)의 단사: $x \in F$이고 $y \notin F$일 때 $g(x) = \varphi(x)$는 $F$에 들고 $g(y) = y$는 $F$에 들지 않습니다.
:::

:::hint
(1)의 전사: $b \in B$가 $F$에 들면, $b$는 $C - B$의 원소가 아니므로 [[closure-under-a-function|닫힘]]의 (4)에 의해 $F$의 어떤 원소의 $\varphi$에 의한 값입니다.
:::

:::hint
(2): [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (5)에 의해 $g$의 역관계는 $g(B)$에서 $B$로의 전단사입니다. (1)이 주는 전단사 $A \to g(B)$ 뒤에 그 역함수를 합성해 보세요.
:::

:::proof
**(1)** $A \subseteq B \subseteq C$이고 $\varphi : C \to A$가 전단사라 하자. 진술처럼 $\varphi$를 $C$에서 $C$로의 함수로 보고 $F = \operatorname{Clo}_\varphi(C - B)$라 하자. [[closure-under-a-function|닫힘]]의 (1), (2), (4)에 의해 다음이 성립한다.

- (a) $C - B \subseteq F \subseteq C$.
- (b) $\varphi(F) \subseteq F$.
- (c) $F = (C - B) \cup \varphi(F)$.

$C$의 원소는 $F$에 들거나 $C - F$에 들고 둘 다에 들지는 않으므로, 진술의 $g$는 $C$의 각 원소 $x$에 대하여 $(x, z) \in g$인 $z$가 정확히 하나인 관계이고 그 $z$는 $x \in F$이면 $\varphi(x)$, $x \in C - F$이면 $x$이다.

*값이 $B$에 든다.* $x \in F$이면 $g(x) = \varphi(x) \in A \subseteq B$이다. $x \in C - F$이면 (a)에서 $x \notin C - B$이고 $x \in C$이므로 $x \in B$이며 $g(x) = x \in B$이다. 따라서 $g \subseteq C \times B$이고 $g : C \to B$는 함수이다.

*단사.* $x, y \in C$이고 $g(x) = g(y)$라 하자. 먼저 $x$와 $y$ 가운데 하나만 $F$에 드는 경우는 없다. $x \in F$이고 $y \notin F$이면 $g(x) = \varphi(x) \in F$((b))이고 $g(y) = y \notin F$이므로 $g(x) \ne g(y)$이기 때문이다($y \in F$, $x \notin F$도 같다). $x, y \in F$이면 $\varphi(x) = \varphi(y)$이고 $\varphi$가 단사이므로 $x = y$이다. $x, y \in C - F$이면 $x = g(x) = g(y) = y$이다.

*전사.* $b \in B$라 하자. $b \notin F$이면 $b \in C - F$이고 $g(b) = b$이다. $b \in F$이면, $b \in B$이므로 $b \notin C - B$이고 (c)에 의해 $b \in \varphi(F)$이다. 곧 $\varphi(x) = b$인 $x \in F$가 있고 $g(x) = \varphi(x) = b$이다.

따라서 $g : C \to B$는 전단사이다. 이제 $A \subseteq B \subseteq C$이고 $|A| = |C|$라 하자. [[equal-cardinality-is-an-equivalence|크기 같음의 성질]]의 (2)에 의해 $|C| = |A|$, 곧 전단사 $\varphi : C \to A$가 있으므로 방금 보인 것에서 $|C| = |B|$이다. 같은 항목의 (2), (3)에 의해 $|A| = |C|$와 $|C| = |B|$에서 $|A| = |B|$이다.

**(2)** $f : A \to B$와 $g : B \to A$가 단사라 하자.

*세 집합.* $A_1 = g(f(A))$, $A_2 = g(B)$라 하자. $f(A) \subseteq B$이므로 상의 정의에서 $A_1 \subseteq A_2$이고, $A_2 \subseteq A$이다.

*$\varphi = g \circ f$.* [[function-composition|합성]] $\varphi = g \circ f : A \to A$는 [[composition-preserves-injectivity-and-surjectivity|합성의 성질]]의 (1)에 의해 단사이다. $a \in A_1$이면 $a = g(b)$인 $b \in f(A)$가 있고 $b = f(x)$인 $x \in A$가 있으므로 $a = \varphi(x)$이다. 거꾸로 $\varphi(x) = g(f(x))$는 $A_1$의 원소이다. 따라서 모든 $x$에서 $\varphi(x) \in A_1$이고, $\varphi$를 $A$에서 $A_1$로의 함수로 본 $\varphi : A \to A_1$은 단사이고 전사, 곧 전단사이다.

*(1)을 쓴다.* (1)을 $A_1 \subseteq A_2 \subseteq A$와 전단사 $\varphi : A \to A_1$에 쓰면, $\varphi$를 $A$ 위의 함수로 보아 정한 닫힘이 $\operatorname{Clo}_{g \circ f}(A - g(B)) = G$이므로, $x \in G$이면 $k(x) = g(f(x))$이고 $x \in A - G$이면 $k(x) = x$인 $k : A \to g(B)$가 전단사이다. 특히 $A - G \subseteq g(B)$이다($x \in A - G$이면 $x = k(x) \in g(B)$).

*$g$를 거꾸로 쓴다.* $g$는 단사이므로 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (5)에 의해 역관계 $\gamma = g^{-1}$는 $g(B)$에서 $B$로의 전단사이고, $a \in g(B)$이면 $\gamma(a)$는 $g(y) = a$인 하나뿐인 $y \in B$이다.

*$h$.* $\gamma \circ k : A \to B$는 합성의 성질의 (3)에 의해 전단사이다. $x \in G$이면 $(\gamma \circ k)(x) = \gamma(g(f(x))) = f(x)$이고($y = f(x)$가 $B$의 원소이고 $g(y) = g(f(x))$이므로), $x \in A - G$이면 $(\gamma \circ k)(x) = \gamma(x)$는 $g(y) = x$인 하나뿐인 $y \in B$이다. 이것은 진술의 $h$가 $\gamma \circ k$와 같은 집합이라는 것, 곧 진술의 $h$가 함수이고 $h = \gamma \circ k$라는 것이다. 따라서 $h : A \to B$는 전단사이다.

**정리.** $|A| \le |B|$이고 $|B| \le |A|$이면 단사 $f : A \to B$와 $g : B \to A$가 있고, (2)의 $h$가 $A$에서 $B$로의 전단사이므로 $|A| = |B|$이다.
:::

## 예시와 반례

:::example[보조정리를 자연수에서 따라가기]
$C = \mathbb{N}$, $B = \{n \in \mathbb{N} : n \ge 2\}$, $A = \{n \in \mathbb{N} : n \ge 3\}$이고 $\varphi(n) = n + 2$라 합시다. $\varphi : C \to A$는 단사이고, $m \in A$이면 $m - 2 \in \mathbb{N}$이고 $\varphi(m - 2) = m$이므로 전사입니다. $C - B = \{1\}$이므로 [[closure-under-a-function|닫힘]]의 (6)으로 $F = \operatorname{Clo}_\varphi(\{1\})$을 계산하면 $B_k = \{2k - 1\}$이고 $F = \{1, 3, 5, 7, \dots\}$, 곧 홀수인 자연수 전체입니다. (1)의 $g$는 홀수 $n$을 $n + 2$로, 짝수 $n$을 그 자신으로 보냅니다.
$$
\begin{gathered}
g(1) = 3,\ g(2) = 2,\ g(3) = 5, \\
g(4) = 4,\ g(5) = 7,\ \dots
\end{gathered}
$$
홀수는 $3, 5, 7, \dots$에, 짝수는 $2, 4, 6, \dots$에 빠짐없이 한 번씩 닿으므로 $g$는 $\mathbb{N}$에서 $B$로의 전단사입니다. $1$을 $B$에 넣으려고 $3$으로 옮기면 $3$의 자리가 차므로 $3$도 $5$로 옮겨야 하고, 이 연쇄가 닫힘 $F$입니다.
:::

:::example[두 단사가 모두 다음 수로 가는 함수일 때]
$A = B = \mathbb{N}$이고 $f(n) = n + 1$, $g(n) = n + 1$이라 합시다. 둘 다 단사이고 $g(B) = \{n \in \mathbb{N} : n \ge 2\}$이므로 $A - g(B) = \{1\}$이며, $g \circ f$는 $n$을 $n + 2$로 보냅니다. 위의 예와 같은 계산으로 $G = \operatorname{Clo}_{g \circ f}(\{1\})$은 홀수인 자연수 전체입니다. (2)의 $h$는 홀수 $x$에서 $f(x) = x + 1$이고, 짝수 $x$에서 $g(y) = x$인 $y$, 곧 $x - 1$입니다.
$$
\begin{gathered}
h(1) = 2,\ h(2) = 1,\ h(3) = 4, \\
h(4) = 3,\ h(5) = 6,\ \dots
\end{gathered}
$$
$h$는 $1$과 $2$, $3$과 $4$, …를 맞바꾸는 전단사입니다. $f$도 $g$도 $1$에 닿지 않지만, 두 단사를 나눠 쓴 $h$는 닿습니다.
:::

:::counterexample[이 예에서는 두 단사 어느 것도 전단사가 아니다]
위의 예에서 $f$도 $g$도 전사가 아닙니다($1$이 값이 아닙니다). 또 모든 $x$에서 $g$를 거꾸로 쓰려 하면 $x = 1$에서 $g(y) = 1$인 $y \in \mathbb{N}$이 없어 값이 정해지지 않습니다. 칸토어–베른슈타인 정리는 주어진 두 단사 가운데 어느 하나가 전단사라고 말하지 않고, 둘을 정의역의 서로 다른 부분에서 나눠 써서 새 전단사를 만듭니다.
:::

## 역사와 맥락

Open Logic 교재는 칸토어가 이 결과를 진술했지만 증명한 것은 다른 사람들이라고 적고, 스탠퍼드 철학 백과사전의 초기 집합론 항목은 데데킨트가 1888년의 저작에서 함수에 대한 집합의 "사슬", 곧 이 사이트의 닫힘의 이론으로 이 정리를 증명했다고 적습니다. 이름은 출처마다 다릅니다. Hammack 은 칸토어–베른슈타인–슈뢰더 정리, Open Logic 교재는 슈뢰더–베른슈타인 정리, 백과사전 항목은 칸토어–베른슈타인 정리라 부르고, 이 사이트는 마지막 이름을 씁니다. 이 항목의 증명 경로(닫힘 하나로 만드는 보조정리)는 Open Logic 교재의 것입니다.

## 확인 질문

:::check[(1)에서 $C - B = \emptyset$이면 $g$는 무엇인가?]
$C - B = \emptyset$이면 [[closure-under-a-function|닫힘]]의 (5)에 의해 $F = \operatorname{Clo}_\varphi(\emptyset) = \emptyset$이므로 모든 $x \in C$에서 $g(x) = x$입니다. 이때 $B = C$이므로 $g$는 $C$ 위의 항등함수이고 전단사입니다.
:::

:::check[(2)에서 $g : B \to A$가 전사이면 $h$는 무엇인가?]
$g(B) = A$이므로 $A - g(B) = \emptyset$이고 $G = \emptyset$입니다. 따라서 모든 $x \in A$에서 $h(x)$는 $g(y) = x$인 $y$이고, $h$는 $g$의 [[inverse-function|역함수]]입니다. $f$는 전혀 쓰이지 않습니다.
:::

:::check[(1)의 단사 증명에서 $F$가 $\varphi$에 대해 닫혀 있다는 것은 어디에 쓰였는가?]
$x \in F$이고 $y \notin F$인 경우입니다. $\varphi(x) \in F$이므로 $g(x) = \varphi(x)$는 $F$에 들고, $g(y) = y$는 $F$에 들지 않아 두 값이 다릅니다. $F$가 닫혀 있지 않다면 $\varphi(x)$가 $F$ 밖의 $y$와 같아져 $g(x) = g(y)$가 될 수 있습니다.
:::
