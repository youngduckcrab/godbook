---
title: 크기 비교의 성질
title_en: Properties of Comparing Cardinalities
aliases: [크기 비교의 반사와 추이, 포함과 크기 비교, properties of cardinality comparison]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 크기 비교는 반사적이고 추이적이며, 부분집합은 전체보다 크기가 크지 않고, 크기가 같은 집합으로 바꾸어 넣어도 크기 비교와 크기 같음, 엄격한 크기 비교가 그대로 성립한다. 공집합은 모든 집합보다 크기가 크지 않다.
requires: [set, subset, empty-set-is-subset, cartesian-product, function, injective-surjective-bijective, function-composition, inverse-function, bijective-iff-inverse-is-a-function, composition-preserves-injectivity-and-surjectivity, image-and-preimage, adding-or-removing-an-element, equal-cardinality, equal-cardinality-is-an-equivalence, comparing-cardinalities, cantors-theorem, n-and-z-have-equal-cardinality]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: 14.3절 Comparing Cardinalities, Definition 14.4, p.281
    checked: original
    note: "출처는 Definition 14.4 에서 |A| ≤ |B| 를 'A 에서 B 로의 단사가 있다'로, |A| < |B| 를 '단사는 있지만 전단사는 없다'로 정의하고, 이 관계의 반사·추이를 명제로 진술하지 않는다(책 전체에서 'transitiv', 'reflexive', 'no larger', 'smaller than' 을 찾으면 14장에서는 14.1절 p.273 에서 크기 같음이 반사·대칭·추이적임을 확인하는 문단만 나온다). 이 항목은 그 정의(이 사이트의 comparing-cardinalities)에서 성질들을 증명한다. (4)의 포함 함수(x 에서의 값이 x 인 함수)를 단사로 쓰는 발상은 출처의 14.4절 연습문제 1 의 풀이(p.364)에도 있다. 예 '정수 전체와 자연수의 멱집합'처럼 이미 아는 두 크기 관계를 이어 붙이는 것은 출처가 14.1절 p.273 에서 크기 같음의 추이를 써서 Example 14.4(|ℝ| = |(0, 1)|)를 얻는 것과 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Sets of Different Sizes, and Cantor's Theorem, content/sets-functions-relations/size-of-sets/comparing-size.tex:26–45"
    checked: original
    note: "출처는 'no larger than' 을 단사의 존재로 정의한 뒤(26–29행) 이것이 반사적이고 추이적이지만 대칭이 아니라는 것은 분명하다고 말하고 증명을 연습으로 남긴다(31–32행). 'smaller than' 은 단사는 있고 전단사는 없는 것으로 정의하고(36–40행) 이것이 비반사적이고 추이적이라는 것을 역시 연습으로 남긴다(42–43행). 이 항목의 (2), (3), (8)(i)과 반례 '크기 비교는 대칭이 아니다'가 이 연습의 앞부분에 해당한다. '<' 의 추이는 칸토어–베른슈타인 정리를 쓰므로 이 항목이 아니라 consequences-of-cantor-bernstein 의 (5)에 있다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
아래에서 $A$, $B$, $C$, $A'$, $B'$는 [[set|집합]]이고, $|A| \le |B|$, $|A| < |B|$는 [[comparing-cardinalities|크기의 비교]]의 표기, $|A| = |B|$, $|A| \ne |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 표기이다. 다음이 성립한다.

1. $|A| = |B|$이면 $|A| \le |B|$이고 $|B| \le |A|$이다.
2. (반사) $|A| \le |A|$이다.
3. (추이) $|A| \le |B|$이고 $|B| \le |C|$이면 $|A| \le |C|$이다.
4. (부분집합) $A \subseteq B$이면 $\{(x, x) : x \in A\}$는 $A$에서 $B$로의 단사이고, 따라서 $|A| \le |B|$이다. 특히 모든 집합 $A$에 대하여 $|\emptyset| \le |A|$이다.
5. (상) $f : A \to B$가 단사이면 같은 집합 $f$를 $A$에서 $f(A)$로의 함수로 본 $f : A \to f(A)$는 전단사이고, 따라서 $|A| = |f(A)|$이다. 이때 [[inverse-function|역관계]] $f^{-1} = \{(b, a) : (a, b) \in f\}$는 $f(A)$에서 $A$로의 전단사이고, $b \in f(A)$에서의 값 $f^{-1}(b)$는 $f(a) = b$인 하나뿐인 $a \in A$이다. 또 $|A| \le |B|$인 것은 정확히 $|A| = |C|$인 $B$의 부분집합 $C$가 있을 때이다.
6. (공집합) $|A| \le |\emptyset|$인 것은 정확히 $A = \emptyset$일 때이다. 또 $|A| = |\emptyset|$인 것도 정확히 $A = \emptyset$일 때이다.
7. (크기가 같은 집합으로 바꾸기) $|A| = |A'|$이고 $|B| = |B'|$이면 다음이 성립한다.
   - (i) $|A| \le |B|$인 것은 정확히 $|A'| \le |B'|$일 때이다.
   - (ii) $|A| = |B|$인 것은 정확히 $|A'| = |B'|$일 때이다.
   - (iii) $|A| < |B|$인 것은 정확히 $|A'| < |B'|$일 때이다.
8. (엄격한 비교) (i) $|A| < |A|$는 성립하지 않는다. (ii) $|A| \le |B|$인 것은 정확히 $|A| < |B|$이거나 $|A| = |B|$일 때이다.
:::

:::english
Let $A$, $B$, $C$, $A'$, $B'$ be sets, with $|A| \le |B|$ and $|A| < |B|$ as in comparing cardinalities and $|A| = |B|$ as in equal cardinality. Then:

1. If $|A| = |B|$, then $|A| \le |B|$ and $|B| \le |A|$.
2. (Reflexivity) $|A| \le |A|$.
3. (Transitivity) If $|A| \le |B|$ and $|B| \le |C|$, then $|A| \le |C|$.
4. (Subsets) If $A \subseteq B$, then $\{(x, x) : x \in A\}$ is an injection from $A$ to $B$, so $|A| \le |B|$. In particular $|\emptyset| \le |A|$ for every set $A$.
5. (Images) If $f : A \to B$ is injective, then the same set $f$ regarded as a function $f : A \to f(A)$ is bijective, so $|A| = |f(A)|$. The inverse relation $f^{-1}$ is then a bijection from $f(A)$ to $A$, and for $b \in f(A)$ the value $f^{-1}(b)$ is the unique $a \in A$ with $f(a) = b$. Moreover, $|A| \le |B|$ holds exactly when $|A| = |C|$ for some subset $C$ of $B$.
6. (Empty set) $|A| \le |\emptyset|$ holds exactly when $A = \emptyset$, and so does $|A| = |\emptyset|$.
7. (Replacing by sets of equal cardinality) If $|A| = |A'|$ and $|B| = |B'|$, then (i) $|A| \le |B|$ iff $|A'| \le |B'|$; (ii) $|A| = |B|$ iff $|A'| = |B'|$; (iii) $|A| < |B|$ iff $|A'| < |B'|$.
8. (Strict comparison) (i) $|A| < |A|$ never holds. (ii) $|A| \le |B|$ holds exactly when $|A| < |B|$ or $|A| = |B|$.
:::

## 직관

$|A| \le |B|$는 "$A$의 원소들을 $B$의 서로 다른 원소에 하나씩 대응시킬 수 있다"는 말입니다. 이렇게 읽으면 성질 대부분이 바로 보입니다. 자기 자신에게는 원소마다 그 원소를 대응시키면 되고(반사), $A$를 $B$에, $B$를 $C$에 대응시켰으면 두 대응을 이어 $A$를 $C$에 대응시킬 수 있으며(추이), $A$가 $B$의 일부이면 원소마다 그 원소 자신을 대응시키면 됩니다(부분집합).

(5)는 "$A$를 $B$에 단사로 대응시킨다"를 "$A$와 크기가 같은 집합을 $B$ 안에서 찾는다"로 바꿔 말한 것입니다. 단사 $f$가 실제로 닿는 원소 전체 $f(A)$를 공역으로 선언하면 $f$는 빠뜨리는 원소가 없어져 전단사가 됩니다. 단사라는 성질은 공역과 무관하고 전사라는 성질만 공역에 달려 있기 때문입니다.

(7)은 크기 비교가 집합 자체가 아니라 크기에만 달려 있다는 것입니다. $|A|$는 대상이 아니므로 "$|A|$에 $|A'|$를 대입한다"는 말은 그대로는 뜻이 없습니다. (7)이 그 대입을 정리로 정당화합니다. 그래서 크기가 같다고 알려진 집합끼리는 어느 쪽으로 비교해도 결과가 같습니다.

빠진 성질도 있습니다. $|A| \le |B|$이고 $|B| \le |A|$이면 $|A| = |B|$인지, 그리고 $<$가 추이적인지는 이 항목이 다루지 않습니다. 두 단사 $A \to B$, $B \to A$를 합성하면 $A$에서 $A$로 돌아오는 단사가 될 뿐 $A$에서 $B$로의 전단사가 나오지는 않기 때문이고, 이것이 다음 항목들의 칸토어–베른슈타인 정리가 하는 일입니다.

## 증명

:::idea
모든 성질을 단사·전단사의 존재로 바꿔 씁니다. 반사는 항등함수, 추이는 단사의 합성, 부분집합은 포함 함수, 상은 공역을 치역으로 줄이기로 얻고, (7)은 (1)과 추이를 몇 번 이어 씁니다.
:::

:::hint
(3): $|A| \le |B|$와 $|B| \le |C|$가 주는 두 단사를 합성하면 무엇이 됩니까?
:::

:::hint
(5)의 앞부분: $f : A \to f(A)$가 전사라는 것은 [[image-and-preimage|상]]의 정의에서 바로 나옵니다.
:::

:::hint
(7)의 (i): $|A'| \le |A|$, $|A| \le |B|$, $|B| \le |B'|$를 (1)과 (3)으로 이어 보세요.
:::

:::proof
**(1)** $|A| = |B|$이면 전단사 $f : A \to B$가 있고 전단사는 단사이므로 $|A| \le |B|$이다. [[equal-cardinality-is-an-equivalence|크기 같음의 성질]]의 (2)(대칭)에 의해 $|B| = |A|$이므로 같은 이유로 $|B| \le |A|$이다.

**(2)** 같은 항목의 (1)(반사)에 의해 $|A| = |A|$이므로 (1)에서 $|A| \le |A|$이다.

**(3)** 단사 $f : A \to B$와 $g : B \to C$가 있다. [[composition-preserves-injectivity-and-surjectivity|합성의 성질]]의 (1)에 의해 $g \circ f : A \to C$는 단사이므로 $|A| \le |C|$이다.

**(4)** $A \subseteq B$라 하자. $i = \{(x, x) : x \in A\}$는 $A \times B$의 부분집합이다($x \in A$이면 $x \in B$이므로). $A$의 각 원소 $a$에 대하여 $(a, b) \in i$인 것은 정확히 $b = a$일 때이므로 그런 $b \in B$가 정확히 하나 있고, $i : A \to B$는 함수이며 $i(a) = a$이다. $i(a) = i(a')$이면 $a = a'$이므로 $i$는 단사이고 $|A| \le |B|$이다. [[empty-set-is-subset|공집합은 모든 집합의 부분집합]]이므로 $\emptyset \subseteq A$이고, 방금 보인 것에서 $|\emptyset| \le |A|$이다.

**(5)** $f : A \to B$가 단사라 하자. 모든 $a \in A$에 대하여 $f(a) \in f(A)$이므로 [[function|함수의 정의]]의 "공역은 선언하기 나름이다"에 의해 같은 집합 $f$는 $A$에서 $f(A)$로의 함수이다. [[injective-surjective-bijective|단사의 정의]]에는 공역이 나오지 않으므로 이 함수도 단사이다. $b \in f(A)$이면 상의 정의에 의해 $f(a) = b$인 $a \in A$가 있으므로 $f : A \to f(A)$는 전사이다. 따라서 전단사이고 $|A| = |f(A)|$이다.

[[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 역관계 $f^{-1}$는 $f(A)$에서 $A$로의 함수이고, [[inverse-function|역함수]]의 등식 $f^{-1} \circ f = i_A$, $f \circ f^{-1} = i_{f(A)}$가 성립한다(여기서 $f$는 $f : A \to f(A)$로 본 것이다). $f^{-1}(b) = f^{-1}(b')$이면 $b = f(f^{-1}(b)) = f(f^{-1}(b')) = b'$이므로 $f^{-1}$은 단사이고, $a \in A$이면 $f^{-1}(f(a)) = a$이므로 $f^{-1} : f(A) \to A$는 전사이다. 또 $b \in f(A)$와 $a \in A$에 대하여 $f^{-1}(b) = a$인 것은 정확히 $(b, a) \in f^{-1}$, 곧 $f(a) = b$일 때이므로, $f(a) = b$인 $a \in A$는 $f^{-1}(b)$ 하나뿐이다.

뒷부분을 보이자. $|A| \le |B|$이면 단사 $f : A \to B$가 있고, $C = f(A)$는 $B$의 부분집합이며 앞부분에 의해 $|A| = |C|$이다. 거꾸로 $C \subseteq B$이고 $|A| = |C|$이면 전단사 $h : A \to C$가 있다. 모든 $a \in A$에 대하여 $h(a) \in C \subseteq B$이므로 같은 집합 $h$는 $A$에서 $B$로의 함수이고, 단사이므로 $|A| \le |B|$이다.

**(6)** $A = \emptyset$이면 (2)에서 $|\emptyset| \le |\emptyset|$이다. 거꾸로 $|A| \le |\emptyset|$이면 함수 $f : A \to \emptyset$가 있다. $A$에 원소 $a$가 있다면 $f(a) \in \emptyset$이어야 하는데 공집합에는 원소가 없으므로 모순이다. 따라서 $A = \emptyset$이다.

$|A| = |\emptyset|$이면 (1)에 의해 $|A| \le |\emptyset|$이므로 방금 보인 것에서 $A = \emptyset$이다. 거꾸로 $A = \emptyset$이면 반사에 의해 $|\emptyset| = |\emptyset|$이다.

**(7)** $|A| = |A'|$이고 $|B| = |B'|$라 하자. 대칭에 의해 $|A'| = |A|$이고 $|B'| = |B|$이다.

(i) $|A| \le |B|$라 하자. (1)에 의해 $|A'| \le |A|$이고 $|B| \le |B'|$이다. (3)을 두 번 쓰면 $|A'| \le |B|$이고 $|A'| \le |B'|$이다. 거꾸로 $|A'| \le |B'|$이면, $|A'| = |A|$, $|B'| = |B|$이므로 방금의 논법에서 $A$와 $A'$, $B$와 $B'$의 자리를 바꾸면 $|A| \le |B|$이다.

(ii) $|A| = |B|$이면 크기 같음의 추이(같은 항목의 (3))를 $|A'| = |A|$, $|A| = |B|$, $|B| = |B'|$에 두 번 쓰면 $|A'| = |B'|$이다. 거꾸로도 자리를 바꾸어 같다.

(iii) $|A| < |B|$는 $|A| \le |B|$이고 $|A| = |B|$가 아니라는 뜻이다. (i)과 (ii)에 의해 이것은 정확히 $|A'| \le |B'|$이고 $|A'| = |B'|$가 아닐 때, 곧 $|A'| < |B'|$일 때이다.

**(8)** (i) $|A| < |A|$이면 $|A| \ne |A|$이어야 하는데 반사에 의해 $|A| = |A|$이므로 성립하지 않는다.

(ii) $|A| \le |B|$라 하자. $|A| = |B|$이면 둘째 경우이고, 아니면 $|A| \le |B|$이고 $|A| \ne |B|$이므로 $|A| < |B|$이다. 거꾸로 $|A| < |B|$이면 정의에 의해 $|A| \le |B|$이고, $|A| = |B|$이면 (1)에 의해 $|A| \le |B|$이다.
:::

## 예시와 반례

:::example[정수 전체와 자연수의 멱집합]
[[cantors-theorem|칸토어 정리]]에 의해 $|\mathbb{N}| < |\mathscr{P}(\mathbb{N})|$이고, [[n-and-z-have-equal-cardinality|자연수와 정수의 크기에 관한 정리]]에 의해 $|\mathbb{N}| = |\mathbb{Z}|$입니다. 반사에 의해 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N})|$이므로 (7)의 (iii)을 $A = \mathbb{N}$, $A' = \mathbb{Z}$, $B = B' = \mathscr{P}(\mathbb{N})$에 쓰면 $|\mathbb{Z}| < |\mathscr{P}(\mathbb{N})|$입니다. $\mathbb{Z}$에서 $\mathscr{P}(\mathbb{N})$으로의 함수를 직접 만들어 보지 않고도 결론이 나옵니다.
:::

:::example[제곱수의 집합과 자연수의 집합]
$f(n) = n^2$으로 정한 $f : \mathbb{N} \to \mathbb{N}$은 단사입니다. $a, b$가 양의 정수이고 $a^2 = b^2$이면 $(a - b)(a + b) = 0$이고 $a + b > 0$이므로 $a = b$이기 때문입니다. (5)에 의해 $|\mathbb{N}| = |f(\mathbb{N})|$이고, $f(\mathbb{N}) = \{1, 4, 9, 16, \dots\}$은 제곱수인 자연수 전체의 집합입니다. 제곱수는 자연수 가운데 드문드문 나타나지만 자연수 전체와 크기가 같습니다.
:::

:::counterexample[서로 크기가 크지 않다고 같은 집합인 것은 아니다]
$\mathbb{N} \subseteq \mathbb{Z}$이므로 (4)에 의해 $|\mathbb{N}| \le |\mathbb{Z}|$이고, $|\mathbb{N}| = |\mathbb{Z}|$([[n-and-z-have-equal-cardinality|자연수와 정수의 크기에 관한 정리]])이므로 (1)에 의해 $|\mathbb{Z}| \le |\mathbb{N}|$입니다. 그러나 $0 \in \mathbb{Z}$이고 $0 \notin \mathbb{N}$이므로 $\mathbb{N} \ne \mathbb{Z}$입니다. 수의 부등식 $a \le b$, $b \le a$에서는 $a = b$가 나오지만, 크기 비교에서 "양쪽으로 크지 않다"로부터 기대할 수 있는 것은 많아야 "크기가 같다"이고 집합이 같다는 것이 아닙니다.
:::

:::counterexample[크기 비교는 대칭이 아니다]
$\{1\} \subseteq \{1, 2\}$이므로 (4)에 의해 $|\{1\}| \le |\{1, 2\}|$입니다. 그러나 $\{1, 2\}$에서 $\{1\}$로의 함수는 $h(1) = h(2) = 1$인 $h$ 하나뿐이고, $1 \ne 2$인데 $h(1) = h(2)$이므로 $h$는 단사가 아닙니다. 따라서 $|\{1, 2\}| \le |\{1\}|$은 성립하지 않습니다. $|A| \le |B|$에서 $|B| \le |A|$를 끌어낼 수 없습니다.
:::

## 확인 질문

:::check[$A \subseteq B$이고 $|B| \le |C|$이면 $|A| \le |C|$인가?]
그렇습니다. (4)에 의해 $|A| \le |B|$이고, (3)(추이)에 의해 $|A| \le |C|$입니다. 단사로 말하면, 단사 $g : B \to C$의 $A$로의 [[adding-or-removing-an-element|제한]] $g|_A$가 $A$에서 $C$로의 단사입니다.
:::

:::check[$A = \{-1, 0, 1\}$이고 $f(x) = x^2$으로 정한 $f : A \to \mathbb{Z}$일 때, (5)로부터 $|A| = |f(A)|$를 얻는가?]
얻지 못합니다. (5)는 $f$가 단사일 때의 명제인데 $-1 \ne 1$이고 $f(-1) = f(1) = 1$이므로 $f$는 단사가 아닙니다. 이때 $f(A) = \{0, 1\}$이고, $f : A \to f(A)$는 전사이지만 단사가 아니어서 전단사가 아닙니다.
:::

:::check[$|A| < |B|$이고 $|B| = |B'|$이면 $|A| < |B'|$인가?]
그렇습니다. (7)의 (iii)을 $A' = A$(반사에 의해 $|A| = |A|$)와 $B$, $B'$에 쓰면 됩니다.
:::
