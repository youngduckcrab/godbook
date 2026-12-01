---
title: 유한집합의 상
title_en: Image of a Finite Set
aliases: [유한집합의 상은 유한집합, 상의 원소의 개수, image of a finite set, finite image]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: intro
summary: 함수가 유한집합 S를 보낸 상 f(S)는 유한집합이고 원소의 개수가 |S| 이하이며, 두 개수가 같은 것은 정확히 f가 S 위에서 단사일 때이다.
requires: [set, subset, set-operations, proof-by-contradiction, function, injective-surjective-bijective, image-and-preimage, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, natural-numbers-are-infinite, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: hammack-book-of-proof
    loc: "12.6절 Image and Preimage, Definition 12.9(p.242), Theorem 12.4와 연습문제 2, 9(p.243). 12.3절 The Pigeonhole Principle Revisited, 함수판(p.233). 3.9절 Fact 3.10(p.104). 14.3절 연습문제 9, 10(p.283). 14.4절의 Figure 14.4 설명(p.284). 풀이 14.3절 연습문제 1(p.363)"
    checked: original
    note: "출처 Definition 12.9(p.242)가 상 f(X) = {f(x) : x ∈ X}를 정의한다. 출처의 비둘기집 원리 함수판(12.3절, p.233)의 2는 유한집합 A, B와 f : A → B에서 |A| < |B|이면 f가 전사가 아니라고 하고, 출처는 이 원리가 자명하다(obvious)고 쓸 뿐 증명하지 않는다. 그 2의 대우는 '전사이면 |B| ≤ |A|'이고, 이 항목의 (4)가 그 대우와 같은 내용이고, (1)은 공역을 f(S)로 선언한 전사 S → f(S)에서 같은 부등식을 말한다. 3.9절 Fact 3.10(p.104)의 둘째 문장(물건 n개를 상자 k개에 넣을 때 n < k이면 빈 상자가 있다)도 같은 내용의 개수판이다. 14.3절 연습문제 10(p.283)은 |A| = |B|인 유한집합 사이의 전사는 단사임을 증명하라는 문제이고, 전사 f|_S : S → f(S)에 쓰면 (2)의 '|f(S)| = |S|이면 S 위에서 단사' 쪽과 같은 내용이다. 같은 곳의 연습문제 9는 같은 가정에서 단사가 전사임을 묻는다. 14.4절(p.284)은 Figure 14.4를 설명하며 단사 g : B → A를 B에서 g(B) = {g(x) : x ∈ B}로의 함수로 보면 전단사라고 쓰는데, (2)의 뒤 문장과 같은 관찰이다. 증명의 (가) f(X) = f(X − {a}) ∪ {f(a)}는 출처 Theorem 12.4의 2(p.243, 연습문제 9) f(W ∪ X) = f(W) ∪ f(X)에서 출처의 W를 X − {a}, 출처의 X를 {a}로 둔 경우와 같은 내용이다. 출처의 풀이(14.3절 연습문제 1, p.363)는 전사 f에서 b마다 원상 a_b를 하나씩 골라 집합 {a_b : b ∈ B}를 만든다. 이 항목은 원상을 고르지 않고 |S|에 대한 귀납으로 증명하며, 이 증명은 이 사이트가 썼다. 예시 '표로 준 함수의 상'은 출처 Example 12.13(p.242)처럼 표로 준 작은 유한집합 위의 함수에서 부분집합의 상을 계산하고, 12.6절 연습문제 2(p.243)도 표로 준 함수의 상을 구하게 한다. 확인 질문 '$S \\subseteq A$이고 $f(S) = B$이며 $B$가 원소를 $5$개 갖는다. $S$가 원소를 $4$개 가질 수 있는가?'는 위 비둘기집 원리 함수판의 2와 같은 발상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(출처의 obvious 주장 대조, 선택 없는 귀납 증명, 전사판 따름 추가). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$f : A \to B$가 [[function]]이고 $S \subseteq A$가 [[finite-set|유한집합]]이라 하자. $f(S)$는 [[image-and-preimage|상]]이고 $|S|$는 [[number-of-elements-is-unique|원소의 개수]]이다. $f$가 **$S$ 위에서 단사**(injective on $S$)라는 것은 $S$의 모든 원소 $s$, $s'$에 대하여 $f(s) = f(s')$이면 $s = s'$라는 것이다. 이것은 $f$의 $S$로의 [[adding-or-removing-an-element|제한]] $f|_S$가 단사라는 것과 같다.

1. $f(S)$는 유한집합이고 $|f(S)| \le |S|$이다. 특히 $A$가 유한집합이면 $f$의 치역 $f(A)$는 유한집합이고 $|f(A)| \le |A|$이다.
2. $|f(S)| = |S|$인 것은 정확히 $f$가 $S$ 위에서 단사일 때이다. 이때 공역을 $f(S)$로 선언한 함수 $f|_S : S \to f(S)$는 전단사이다.
3. $f$가 $S$ 위에서 단사가 아니면, 곧 $s \ne s'$이고 $f(s) = f(s')$인 $s, s' \in S$가 있으면 $|f(S)| < |S|$이다.
4. (전사의 경우) $A$가 유한집합이고 $f : A \to B$가 전사이면 $B$는 유한집합이고 $|B| \le |A|$이다.

증명에서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z6)–(Z8), (L1), (L3)을 인용하고, [[finite-set]]의 (F1), (F2), (F4), [[adding-or-removing-an-element]]의 (a), (b), [[number-of-elements-is-unique]]의 1을 쓴다. 원상을 하나씩 고르지 않는다.
:::

:::english
Let $f : A \to B$ be a function and let $S \subseteq A$ be a finite set. Here $f(S)$ is the image and $|S|$ is the number of elements. We say $f$ is **injective on $S$** when, for all elements $s$, $s'$ of $S$, $f(s) = f(s')$ implies $s = s'$. This is the same as saying that the restriction $f|_S$ of $f$ to $S$ is injective.

1. $f(S)$ is a finite set and $|f(S)| \le |S|$. In particular, if $A$ is a finite set, then the range $f(A)$ of $f$ is a finite set and $|f(A)| \le |A|$.
2. $|f(S)| = |S|$ holds exactly when $f$ is injective on $S$. In that case the function $f|_S : S \to f(S)$, with codomain declared to be $f(S)$, is a bijection.
3. If $f$ is not injective on $S$, that is, if there are $s, s' \in S$ with $s \ne s'$ and $f(s) = f(s')$, then $|f(S)| < |S|$.
4. (Surjective case) If $A$ is a finite set and $f : A \to B$ is surjective, then $B$ is a finite set and $|B| \le |A|$.

In the proof we cite (Z1) of the entry on prime numbers and (Z6)–(Z8), (L1), (L3) of the entry on the well-ordering principle, and we use (F1), (F2), (F4) of the entry on finite sets, (a) and (b) of the entry on adding or removing one element, and 1 of the entry on the uniqueness of the number of elements. We never choose preimages one at a time.
:::

## 직관

학생들의 모임 $S$에서 학생마다 담임 선생님을 정한 것이 함수 $f$이고, 그 학생들의 담임을 모두 모은 것이 상 $f(S)$입니다. 학생 한 명에게 선생님이 한 명씩 정해지므로(함수의 존재와 유일 조건), 모인 선생님은 학생보다 많을 수 없습니다. 두 수가 같은 것은 두 학생이 같은 선생님을 담임으로 두는 일이 없을 때, 곧 $f$가 $S$ 위에서 단사일 때입니다.

흔히 떠올리는 증명은 "$f(S)$의 선생님마다 그 반 학생을 한 명씩 골라 세운다"입니다. 이 항목은 그렇게 고르지 않습니다. 대신 학생을 한 명씩 빼면서 $|S|$에 대한 귀납을 씁니다. 학생 $a$ 한 명을 빼면 담임의 모임은 그대로이거나 $f(a)$ 한 명만 빠지므로 많아야 하나 줄어듭니다. 이 귀납은 [[subset-of-finite-set|유한집합의 부분집합]]의 증명과 같은 모양입니다.

단사인지는 $S$ 위에서만 봅니다. $f$가 $A$ 전체에서 단사가 아니어도, 값이 겹치는 두 원소가 $S$에 함께 들어 있지 않으면 $|f(S)| = |S|$입니다(아래 예시).

## 증명

:::idea
$|S|$에 대한 귀납법. $S$에서 원소 $a$ 하나를 빼면 $f(S) = f(S - \{a\}) \cup \{f(a)\}$이므로 상의 원소는 그대로이거나 하나 준다. 등호의 판정에서는 단사이면 $f|_S$가 $S$에서 $f(S)$로의 전단사이고, 단사가 아니면 값이 겹치는 두 원소 가운데 하나 $s'$을 빼도 상이 그대로라서 $f(S)$가 원소 $|S| - 1$개인 집합 $S - \{s'\}$의 상과 같아진다.
:::

:::hint
정수 $n \ge 0$마다 "원소를 $n$개 갖는 $A$의 모든 부분집합 $S$에 대하여, $f(S)$가 원소를 $m$개 갖는 정수 $m$이 있어 $0 \le m \le n$이다"를 $P_n$으로 두세요. 귀납 단계에서는 $f(a)$가 $f(S - \{a\})$에 이미 들어 있는지로 경우를 나눕니다.
:::

:::hint
3에서는 $f(s) = f(s')$, $s \ne s'$일 때 $s'$을 뺀 $S - \{s'\}$를 보세요. $f(s')$은 $s$의 값이기도 하므로 $f(S - \{s'\})$에 이미 들어 있습니다.
:::

:::proof
먼저 작은 사실 셋을 보인다. $X \subseteq A$이고 $x \in X$이면 [[image-and-preimage|상]]의 1에 의해 $f(x) \in f(X)$이다($f(x) \in B$이고 $x$가 $f(x) = f(x)$인 $X$의 원소이다).

(가) $X \subseteq A$이고 $a \in X$이면 $f(X) = f(X - \{a\}) \cup \{f(a)\}$이다. $b \in f(X)$이면 상의 1에 의해 $f(x) = b$인 $x \in X$가 있다. $x = a$이면 $b = f(a) \in \{f(a)\}$이고, $x \ne a$이면 $x \in X - \{a\}$이므로 $b \in f(X - \{a\})$이다. 거꾸로 $b \in f(X - \{a\})$이면 $f(x) = b$인 $x \in X - \{a\}$가 있고 $x \in X$이므로 $b \in f(X)$이다. 또 $a \in X$이므로 $f(a) \in f(X)$이다.

(나) 집합 $Y$와 $c \in Y$에 대하여 $Y \cup \{c\} = Y$이다. $y \in Y \cup \{c\}$이면 $y \in Y$이거나 $y = c \in Y$이고, 거꾸로 $Y \subseteq Y \cup \{c\}$이다.

**1의 증명.** 정수 $n \ge 0$에 대하여 명제 $P_n$을 "원소를 $n$개 갖는 $A$의 모든 부분집합 $S$에 대하여, $f(S)$가 원소를 $m$개 갖는 정수 $m$이 있어 $0 \le m \le n$이다"로 정한다. 시작점이 $0$인 [[mathematical-induction]]으로 모든 $n \ge 0$에서 $P_n$이 참임을 보인다.

*기초 단계 ($P_0$).* $S$가 원소를 $0$개 가지면 [[finite-set]]의 (F2)에 의해 $S = \emptyset$이다. $b \in f(\emptyset)$이면 상의 1에 의해 $f(x) = b$인 $x \in \emptyset$이 있어야 하는데 그런 $x$는 없으므로 $f(\emptyset) = \emptyset$이다. (F2)에 의해 $\emptyset$은 원소를 $0$개 가지므로 $m = 0$으로 두면 $0 \le 0 \le 0$이다.

*귀납 단계.* $n \ge 0$인 정수 $n$에 대하여 $P_n$이 참이라고 가정한다. $S \subseteq A$가 원소를 $n + 1$개 갖는다고 하자. 전단사 $h : \{1, \dots, n+1\} \to S$가 있고, (F1)에 의해 $n + 1 \in \{1, \dots, n+1\}$이므로 $a = h(n+1)$은 $S$의 원소이다. [[adding-or-removing-an-element]]의 (b)에 의해 $S' = S - \{a\}$는 원소를 $n$개 갖고, $S' \subseteq S \subseteq A$이다. $P_n$에 의해 $f(S')$이 원소를 $m'$개 갖는 정수 $m'$이 있어 $0 \le m' \le n$이다. (가)에 의해 $f(S) = f(S') \cup \{f(a)\}$이다. 두 경우로 나눈다.

*경우 1: $f(a) \in f(S')$.* (나)에 의해 $f(S) = f(S')$이므로 $f(S)$는 원소를 $m'$개 갖는다. $m = m'$으로 두면 $0 \le m$이고, $m' \le n$과 (L3)의 $n < n + 1$에서 (Z6)에 의해 $m < n + 1$이므로 $m \le n + 1$이다.

*경우 2: $f(a) \notin f(S')$.* 같은 항목의 (a)에 의해 $f(S) = f(S') \cup \{f(a)\}$는 원소를 $m' + 1$개 갖는다. $m = m' + 1$로 두면 $m' \le n$의 양변에 $1$을 더해 (Z7)에 의해 $m \le n + 1$이다. 또 $0 \le m'$의 양변에 $1$을 더해 (Z7)에 의해 $1 \le m$이고, (Z8)의 $0 < 1$과 (Z6)에 의해 $0 < m$이므로 $0 \le m$이다.

두 경우 모두 $P_{n+1}$의 결론이 성립한다. 귀납법의 원리에 의해 모든 $n \ge 0$에서 $P_n$이 참이다.

이제 $S \subseteq A$가 유한집합이면 $S$는 원소를 $|S|$개 가지므로 $P_{|S|}$에 의해 $f(S)$가 원소를 $m$개 갖는 정수 $0 \le m \le |S|$가 있다. 따라서 $f(S)$는 유한집합이고 [[number-of-elements-is-unique]]의 1에 의해 $|f(S)| = m \le |S|$이다. $A$가 유한집합이면 $S = A$로 두어 $f(A)$에 대한 문장을 얻는다. [[function]]의 진술에 의해 $f$의 치역은 $\{f(a) : a \in A\} = f(A)$이다.

**제한에 관한 문장.** [[adding-or-removing-an-element|제한]]의 진술에 의해 $f|_S$는 $S$에서 $B$로의 함수이고 모든 $s \in S$에서 $f|_S(s) = f(s)$이다. 따라서 $S$의 원소 $s$, $s'$에 대하여 $f|_S(s) = f|_S(s')$인 것은 정확히 $f(s) = f(s')$일 때이고, [[injective-surjective-bijective|단사의 동치 꼴]]에 의해 $f|_S$가 단사인 것은 정확히 $f$가 $S$ 위에서 단사일 때이다.

**3의 증명.** $s, s' \in S$이고 $s \ne s'$, $f(s) = f(s')$라 하고 $n = |S|$로 둔다. $s \in S$이므로 $S \ne \emptyset$이고, (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로 $n \ne 0$이다. $n \ge 0$은 $n > 0$ 또는 $n = 0$이므로 $n > 0$이고, (Z1)에 의해 $1 \le n$이며 양변에서 $1$을 빼면 (Z7)에 의해 $p = n - 1$은 $0 \le p$인 정수이고 $p + 1 = n$이다. [[adding-or-removing-an-element]]의 (b)에 의해 $S' = S - \{s'\}$은 원소를 $p$개 갖는다. $s \in S$이고 $s \ne s'$이므로 $s \in S'$이고, 위의 작은 사실에 의해 $f(s') = f(s) \in f(S')$이다. (가)와 (나)에 의해 $f(S) = f(S') \cup \{f(s')\} = f(S')$이다. $S' \subseteq A$에 1을 쓰면 $|f(S')| \le |S'| = p$이고, (L3)에 의해 $p < p + 1 = n$이므로 (Z6)에 의해 $|f(S)| = |f(S')| < n = |S|$이다.

**2의 증명.** $f$가 $S$ 위에서 단사라 하자. 위의 문장에 의해 $f|_S$는 단사이다. $s \in S$이면 $f|_S(s) = f(s) \in f(S)$이므로 [[function]]의 진술(공역은 선언하기 나름이다)에 의해 같은 집합 $f|_S$가 $S$에서 $f(S)$로의 함수이고, 단사 여부는 공역에 달려 있지 않으므로 단사이다. $b \in f(S)$이면 상의 1에 의해 $f(x) = b$인 $x \in S$가 있고 $f|_S(x) = b$이므로 $f|_S : S \to f(S)$는 전사이다. 따라서 $f|_S : S \to f(S)$는 전단사이다. $S$가 원소를 $|S|$개 가지므로 (F4)에 의해 $f(S)$도 원소를 $|S|$개 갖고, [[number-of-elements-is-unique]]의 1에 의해 $|f(S)| = |S|$이다.

거꾸로 $|f(S)| = |S|$라 하자. $f$가 $S$ 위에서 단사가 아니라면 [[injective-surjective-bijective|단사의 부정]]과 위의 제한에 관한 문장에 의해 $s \ne s'$이고 $f(s) = f(s')$인 $s, s' \in S$가 있고, 3에 의해 $|f(S)| < |S|$이다. 이것은 $|S| = |f(S)|$, 곧 $|S| \le |f(S)|$와 함께 성립하여 (L1)에 어긋난다. 따라서 $f$는 $S$ 위에서 단사이다.

**4의 증명.** 상의 1에 의해 $f(A) \subseteq B$이고, $b \in B$이면 $f : A \to B$가 전사이므로 $f(a) = b$인 $a \in A$가 있어 $b \in f(A)$이다. 따라서 $f(A) = B$이고, 1에 의해 $B$는 유한집합이며 $|B| = |f(A)| \le |A|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[표로 준 함수의 상]
$A = \{1, 2, 3, 4, 5\}$, $B = \{\text{가}, \text{나}, \text{다}, \text{라}\}$이고 $f = \{(1, \text{나}), (2, \text{다}), (3, \text{나}), (4, \text{가}), (5, \text{다})\}$라 합시다. 가, 나, 다, 라는 서로 다른 대상입니다. $A = \{1, \dots, 5\}$이므로 [[finite-set]]의 (F2)에 의해 $|A| = 5$입니다.

$f(A) = \{\text{가}, \text{나}, \text{다}\}$이고 $\{(1, \text{가}), (2, \text{나}), (3, \text{다})\}$로 $|f(A)| = 3$입니다. $1 \ne 3$이고 $f(1) = f(3) = \text{나}$이므로 $f$는 $A$ 위에서 단사가 아니고, 3과 맞게 $3 < 5$입니다.

$S = \{1, 2, 4\}$로 두면 $f(S) = \{\text{나}, \text{다}, \text{가}\}$입니다. $S$의 세 원소의 값 나, 다, 가가 서로 다르므로 $f$는 $S$ 위에서 단사이고, 2와 맞게 $|f(S)| = 3 = |S|$입니다. $S$는 $\{(1, 1), (2, 2), (3, 4)\}$로 원소를 $3$개 갖습니다.
:::

:::example[상수함수]
$c \in B$이고 $f : A \to B$가 모든 $x \in A$에서 $f(x) = c$인 함수라 합시다. $S \subseteq A$가 원소를 $n$개($n \ge 1$) 가지면 전단사 $\{1, \dots, n\} \to S$의 $1$에서의 값으로 $S$의 원소 $x$가 있어($1 \le n$이므로 $1 \in \{1, \dots, n\}$) $c = f(x) \in f(S)$이고, $f(S)$의 원소는 모두 어떤 $x \in S$의 값 $c$이므로 $f(S) = \{c\}$입니다. $\{(1, c)\}$로 $|f(S)| = 1$입니다. 2에 의해 $f$가 $S$ 위에서 단사인 것은 정확히 $n = 1$일 때입니다. $S = \emptyset$이면 $f(\emptyset) = \emptyset$이고 $|f(\emptyset)| = 0 = |\emptyset|$입니다. $S$ 위에서 단사라는 조건은 확인할 두 원소가 없으므로 참이고, 2와 맞습니다.
:::

:::counterexample[상이 유한집합이어도 정의역은 무한집합일 수 있다]
1의 역 "$f(S)$가 유한집합이면 $S$도 유한집합이다"는 거짓입니다. $f : \mathbb{N} \to \mathbb{Z}$를 모든 $n \in \mathbb{N}$에서 $f(n) = 0$으로 두면 $1 \in \mathbb{N}$이므로 $f(\mathbb{N}) = \{0\}$이고, $\{(1, 0)\}$로 원소를 $1$개 갖는 유한집합입니다. 그러나 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 1에 의해 $\mathbb{N}$은 무한집합입니다. 1은 $S$가 유한집합이라는 가정에서 출발하는 정리입니다.
:::

## 확인 질문

:::check[$f : A \to B$이고 $S \subseteq A$가 원소를 $6$개 가지며 $f(S)$도 원소를 $6$개 갖는다. $s, s' \in S$이고 $f(s) = f(s')$이면 무엇을 말할 수 있는가?]
$s = s'$입니다. $|f(S)| = 6 = |S|$이므로 2에 의해 $f$는 $S$ 위에서 단사이고, 단사의 정의에 의해 $f(s) = f(s')$에서 $s = s'$가 나옵니다.
:::

:::check[$S \subseteq A$이고 $f(S) = B$이며 $B$가 원소를 $5$개 갖는다. $S$가 원소를 $4$개 가질 수 있는가?]
없습니다. $S$가 원소를 $4$개 가지면 1에 의해 $5 = |B| = |f(S)| \le |S| = 4$인데, [[well-ordering-principle]]의 (L3)에 의해 $4 < 4 + 1 = 5$이고 $4 < 5$와 $5 \le 4$는 (L1)에 의해 함께 성립하지 않습니다. $S$가 유한집합이면 1에 의해 $5 = |f(S)| \le |S|$이므로 $S$는 원소를 $5$개 이상 가져야 합니다.
:::
