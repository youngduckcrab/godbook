---
title: 이진법으로 적은 소속 관계
title_en: "Membership Read from Binary Digits"
aliases: [아커만 부호화, 이진 소속 관계, 유한한 집합의 부호, 유전적으로 유한한 집합, Ackermann coding, BIT predicate, hereditarily finite sets]
kind: theorem
field: logic-foundations
msc: ["03E30", "03C62"]
level: undergrad
proof: full
summary: "0 이상인 정수 사이에 a 가 b 의 이진 자리 가운데 1 인 자리의 번호라는 관계를 주면, 이 관계는 외연적인 정초 관계이고 짝, 합집합, 멱집합, 분리, 치환, 기초에 해당하는 문장이 모두 성립하지만 무한 공리에 해당하는 문장은 성립하지 않는다는 것과, 누적 위계의 유한 단계가 이 관계의 처음 부분과 동형이라는 것을 증명한다."
requires: [set, subset, power-set, set-operations, function, image-and-preimage, injective-surjective-bijective, image-of-finite-set, finite-set, subset-of-finite-set, number-of-functions, mathematical-induction, strong-induction, well-ordering-principle, well-ordered-set, sum-over-a-finite-set, power-of-a-real-number, rado-graph, well-founded-relation, extensional-well-founded-relation, von-neumann-ordinals, finite-stages-of-the-cumulative-hierarchy]
sources:
  - ref: cameron-random-graph
    loc: "1.2 Some constructions 절, Theorem 2 와 그 증명, 그 다음 문단, p.3"
    checked: original
    note: "출처는 집합론의 가산 모형에서 한쪽이 다른 쪽의 원소일 때 잇는 그래프가 라도 그래프라는 것을 증명하고, 그 증명에 공집합, 짝, 합집합, 기초의 공리만 쓰이며 무한 공리는 필요 없다고 적은 뒤, 유한집합을 2 의 거듭제곱의 합으로 부호화해 그래프를 적는다. 이 부호가 이 항목의 N(A) 이고, 이 항목의 관계는 그 부호를 거꾸로 읽은 것이다."
  - ref: zambella-creche-model-theory
    loc: "Some relational structures 장, Random graphs 절, Exercise ex_RGnonfiniteaxiom, relational.tex:336–341"
    checked: original
    note: "유전적으로 유한한 집합의 소속 관계로 그래프를 만드는 문제이다."
  - ref: open-logic-project-text
    loc: "Infinity, 무한 공리, content/set-theory/z/infinity-again.tex:40–46"
    checked: original
    note: "(3)은 이 공리에서 소속을 이진 자리로 바꾼 문장을 다룬다. (1)–(4)의 증명은 이 항목에서 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0}$으로 쓴다. "$b$의 $2^a$ 자리가 $1$이다"는 [[rado-graph|라도 그래프]]의 것이고, 거듭제곱 $2^a$은 [[power-of-a-real-number|실수의 거듭제곱]], 합 $\sum_{a \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 정초 관계와 $\operatorname{pred}$, 닫힌 부분집합은 [[well-founded-relation|정초 관계]]의 것이고, 외연적이라는 것과 동형사상은 [[extensional-well-founded-relation|외연적인 정초 관계]]의 것이며, $V_n$은 [[finite-stages-of-the-cumulative-hierarchy|누적 위계의 유한 단계]]의 것, $\in_{V_n}$은 [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 것이다.

**이진 소속 관계.** $a, b \in \mathbb{Z}_{\ge 0}$에 대하여 $b$의 $2^a$ 자리가 $1$일 때 $a \mathrel{\varepsilon} b$로 쓴다. $\varepsilon$은 $\mathbb{Z}_{\ge 0}$ 위의 관계이고, $\operatorname{pred}_\varepsilon(b)$는 $b$에서 값이 $1$인 자리의 번호 전체의 집합이다. 이 항목에서 $\varepsilon$은 작은 양수를 뜻하지 않는다.

**집합의 수.** $\mathbb{Z}_{\ge 0}$의 유한 부분집합 $A$에 대하여
$$
N(A) = \sum_{a \in A} 2^a
$$
으로 쓴다. $N(\emptyset) = 0$이다.

다음이 성립한다. $a$, $b$, $x$, $y$는 $\mathbb{Z}_{\ge 0}$의 원소이다.

1. (자리와 수)
   - (i) $A$에 $N(A)$를 대응시키는 함수는 $\mathbb{Z}_{\ge 0}$의 유한 부분집합 전체의 집합에서 $\mathbb{Z}_{\ge 0}$으로의 전단사이고, $b$를 $\operatorname{pred}_\varepsilon(b)$로 보내는 함수가 그 역함수이다.
   - (ii) $a \mathrel{\varepsilon} b$이면 $2^a \le b$이고 $a < b$이다. $\varepsilon$은 정초이고 외연적이다.
   - (iii) $h \ge 0$이 정수이면, $\mathbb{Z}_{\ge 0}$의 유한 부분집합 $A$에 대하여 $N(A) < 2^h$인 것은 정확히 $A$의 모든 원소가 $h$보다 작을 때이다.
2. (성립하는 문장) $b$와 $b'$이 $\mathbb{Z}_{\ge 0}$의 원소라 하자. 다음 각각에서 말하는 수는 하나뿐이다.
   - (i) (공집합과 짝) $\operatorname{pred}_\varepsilon(0) = \emptyset$이고, $\operatorname{pred}_\varepsilon(c) = \{b, b'\}$인 $c \in \mathbb{Z}_{\ge 0}$이 있다.
   - (ii) (합집합) $x \mathrel{\varepsilon} u$인 것이 정확히 $x \mathrel{\varepsilon} a$이고 $a \mathrel{\varepsilon} b$인 $a$가 있을 때인 $u \in \mathbb{Z}_{\ge 0}$이 있다.
   - (iii) (멱집합) $x \mathrel{\varepsilon} p$인 것이 정확히 $\operatorname{pred}_\varepsilon(x) \subseteq \operatorname{pred}_\varepsilon(b)$일 때인 $p \in \mathbb{Z}_{\ge 0}$이 있다.
   - (iv) (분리) $S \subseteq \mathbb{Z}_{\ge 0}$이 어떤 부분집합이든 $\operatorname{pred}_\varepsilon(c) = \operatorname{pred}_\varepsilon(b) \cap S$인 $c \in \mathbb{Z}_{\ge 0}$이 있다.
   - (v) (치환) $F : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$이 어떤 함수이든 $\operatorname{pred}_\varepsilon(c) = F(\operatorname{pred}_\varepsilon(b))$인 $c \in \mathbb{Z}_{\ge 0}$이 있다. 오른쪽은 [[image-and-preimage|상]]이다.

   또 (vi) (기초) $b \ne 0$이면 $a \mathrel{\varepsilon} b$이고 $x \mathrel{\varepsilon} a$이면서 $x \mathrel{\varepsilon} b$인 $x$가 없는 $a$가 있다. 이 $a$는 여럿일 수 있다.
3. (무한의 문장은 성립하지 않는다) $\operatorname{pred}_\varepsilon(a + 2^a) = \operatorname{pred}_\varepsilon(a) \cup \{a\}$이다. $0 \mathrel{\varepsilon} b$이고, $a \mathrel{\varepsilon} b$인 모든 $a$에서 $(a + 2^a) \mathrel{\varepsilon} b$인 $b$는 없다.
4. (유한 단계) $n \ge 0$이 정수이고 $I_n = \{b \in \mathbb{Z}_{\ge 0} : b < |V_n|\}$이라 하자. $I_n$은 $\varepsilon$-닫힌 부분집합이고, $\in_{V_n}$과 $\varepsilon$에 대한 동형사상 $f_n : V_n \to I_n$이 정확히 하나 있다. 모든 $x \in V_n$에서
   $$
   f_n(x) = \sum_{y \in x} 2^{f_n(y)}
   $$
   이고, $f_n$은 $f_{n+1}$을 $V_n$으로 제한한 것과 같다.
:::

:::english
For $a, b \in \mathbb{Z}_{\ge 0}$ write $a \mathrel{\varepsilon} b$ if the binary digit of $b$ at $2^a$ is $1$, and for a finite $A \subseteq \mathbb{Z}_{\ge 0}$ put $N(A) = \sum_{a \in A} 2^a$.

1. (i) $A \to N(A)$ is a bijection from the finite subsets of $\mathbb{Z}_{\ge 0}$ to $\mathbb{Z}_{\ge 0}$, with inverse $b \to \operatorname{pred}_\varepsilon(b)$. (ii) If $a \mathrel{\varepsilon} b$, then $2^a \le b$ and $a < b$. The relation $\varepsilon$ is well-founded and extensional. (iii) For an integer $h \ge 0$, $N(A) < 2^h$ if and only if all elements of $A$ are less than $h$.
2. Let $b, b' \in \mathbb{Z}_{\ge 0}$. The number asserted to exist in each of (i)–(v) is unique. (i) $\operatorname{pred}_\varepsilon(0) = \emptyset$, and some $c$ has $\operatorname{pred}_\varepsilon(c) = \{b, b'\}$. (ii) Some $u$ satisfies: $x \mathrel{\varepsilon} u$ if and only if $x \mathrel{\varepsilon} a$ and $a \mathrel{\varepsilon} b$ for some $a$. (iii) Some $p$ satisfies: $x \mathrel{\varepsilon} p$ if and only if $\operatorname{pred}_\varepsilon(x) \subseteq \operatorname{pred}_\varepsilon(b)$. (iv) For every $S \subseteq \mathbb{Z}_{\ge 0}$ some $c$ has $\operatorname{pred}_\varepsilon(c) = \operatorname{pred}_\varepsilon(b) \cap S$. (v) For every function $F : \mathbb{Z}_{\ge 0} \to \mathbb{Z}_{\ge 0}$ some $c$ has $\operatorname{pred}_\varepsilon(c) = F(\operatorname{pred}_\varepsilon(b))$. (vi) If $b \ne 0$, there is $a \mathrel{\varepsilon} b$ such that no $x$ satisfies both $x \mathrel{\varepsilon} a$ and $x \mathrel{\varepsilon} b$.
3. We have $\operatorname{pred}_\varepsilon(a + 2^a) = \operatorname{pred}_\varepsilon(a) \cup \{a\}$. There is no $b$ with $0 \mathrel{\varepsilon} b$ such that $a \mathrel{\varepsilon} b$ implies $(a + 2^a) \mathrel{\varepsilon} b$.
4. For an integer $n \ge 0$ let $I_n = \{b \in \mathbb{Z}_{\ge 0} : b < |V_n|\}$. This set is $\varepsilon$-closed, and there is exactly one isomorphism $f_n : V_n \to I_n$ for $\in_{V_n}$ and $\varepsilon$. It satisfies $f_n(x) = \sum_{y \in x} 2^{f_n(y)}$ for all $x \in V_n$, and $f_n$ is the restriction of $f_{n+1}$ to $V_n$.
:::

## 직관

$13$을 이진법으로 적으면 $1101$입니다. $13 = 2^0 + 2^2 + 2^3$이므로 $13$은 $0$, $2$, $3$번 자리가 $1$인 수입니다. 이것을 "$13$은 $0$, $2$, $3$을 원소로 갖는 집합이다"로 읽어 봅시다. 그러면 정수마다 집합이 하나씩 짝지어지고, 원소로 쓰인 $0$, $2$, $3$도 다시 정수이므로 같은 방법으로 집합으로 읽을 수 있습니다. $0$은 빈 집합이고 $2 = 2^1$은 $1$만 원소로 갖는 집합입니다. 정수만 가지고 집합의 세계를 흉내 낸 것입니다.

이 세계에서는 집합론의 공리로 쓰이는 문장이 대부분 성립합니다. 까닭은 하나입니다. $\mathbb{Z}_{\ge 0}$의 유한 부분집합은 빠짐없이 어떤 정수의 원소 전체입니다. 짝, 합집합, 멱집합, 분리, 치환이 만들어 내라고 하는 모임은 유한집합에서 시작하면 모두 유한집합이므로, 그것을 원소로 갖는 정수가 있습니다.

무한 공리만은 다릅니다. 무한 공리는 $\emptyset$을 원소로 갖고, $x$를 원소로 가지면 $x \cup \{x\}$도 원소로 갖는 집합이 있다고 말합니다. 이 세계에서 $x \cup \{x\}$에 해당하는 수는 $a + 2^a$이고 이것은 $a$보다 크므로, 그런 집합은 원소가 끝없이 많아야 합니다. 그런데 정수의 이진 자리 가운데 $1$인 것은 유한 개뿐입니다. 이 구조를 보면, 위에 적은 다른 문장들이 모두 성립하는 곳에서도 무한 공리에 해당하는 문장은 거짓일 수 있다는 것을 알 수 있습니다.

(4)는 이 흉내가 정확하다는 것을 말합니다. 공집합에서 멱집합을 되풀이한 $V_n$은 정수 $0$부터 $|V_n| - 1$까지에 이진 소속 관계를 준 것과 같은 모양입니다. 예를 들어 $V_4$의 원소 $16$개는 $0$부터 $15$까지의 정수로 적힙니다.

[[rado-graph|라도 그래프]]는 같은 관계에서 방향을 지운 것입니다. $a \mathrel{\varepsilon} b$이거나 $b \mathrel{\varepsilon} a$일 때 $a$와 $b$를 변으로 이으면 그 그래프가 됩니다.

## 증명

:::idea
모든 정수는 서로 다른 $2$의 거듭제곱의 합으로 하나로 쓰입니다. 이것이 (1)의 (i)이고, (2)는 만들려는 모임이 유한집합인지만 확인하면 됩니다. (4)는 $f_{n+1}(x)$를 $x$의 원소들의 $f_n$ 값이 자리인 수로 정해 귀납법으로 보입니다.
:::

:::hint
(4)에서 $f_{n+1}$을 정한 다음, $V_n$의 원소에서는 $f_{n+1}$이 $f_n$과 같은 값을 갖는다는 것을 먼저 보이세요. $f_n$이 동형사상이면 $f_n(x)$의 자리 전체는 어떤 집합인가요?
:::

:::proof
"라도 (n)"은 [[rado-graph|라도 그래프]]의 번호, "합 (n)"은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호, "거듭제곱 (n)"은 [[power-of-a-real-number|실수의 거듭제곱]]의 번호이다. $a < b$이면 거듭제곱 (6)의 (iv)에 의해 $2^a < 2^b$이다. 따라서 $2^a < 2^b$이면 $a < b$이다. $A$가 유한집합이고 $a \in A$이면 항이 모두 양수이므로 합 (5)의 (iii)과 (1)의 (iii)에 의해 $2^a \le N(A)$이다. $N(A)$는 정수 $|A|$개의 합이므로 정수이다. 이 사실들은 따로 적지 않고 쓴다. 또 모든 $a \ge 0$에서 $a < 2^a$이다. $0 < 1$이고, $a < 2^a$이면 $a + 1 \le 2^a < 2^{a+1}$이기 때문이다.

**1의 증명.** (ii)의 앞부분. $a \mathrel{\varepsilon} b$이면 라도 (1)에 의해 $2^a \le b$이고 $a < b$이다. 따라서 $\operatorname{pred}_\varepsilon(b)$는 $b$보다 작은 $0$ 이상인 정수들로 된 유한집합이다.

(i) 라도 (2)에 의해 $A$가 유한 부분집합이면 $\operatorname{pred}_\varepsilon(N(A)) = A$이다. 이제 모든 $b$가 어떤 $N(A)$라는 것을 [[strong-induction|강한 귀납법]]으로 보이자. $b = 0$이면 $A = \emptyset$이다. $b \ge 1$이고 $b$보다 작은 수에서 성립한다고 하자. $2^m \le b$인 $m \ge 0$ 전체의 집합은 $0$을 원소로 갖고 $m < 2^m \le b$이므로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4번에 의해 그 최대 원소 $m$이 있고 $2^m \le b < 2^{m+1} = 2^m + 2^m$이다. $0 \le b - 2^m < b$이므로 $b - 2^m = N(A)$인 $A$가 있다. $a \in A$이면 $2^a \le b - 2^m < 2^m$이므로 $a < m$이고, 따라서 $m \notin A$이다. 합 (5)의 (i)과 (1)의 (iii)에 의해 $N(A \cup \{m\}) = N(A) + 2^m = b$이다.

그러므로 $b = N(A)$이면 $\operatorname{pred}_\varepsilon(b) = A$이고 $N(\operatorname{pred}_\varepsilon(b)) = b$이다. 두 함수를 어느 순서로 이어도 항등함수이므로 둘은 서로 역함수인 전단사이다.

(ii)의 뒷부분. $a$에 $a + 1$을 대응시키는 단사로 $(\mathbb{N}, \le)$의 정렬을 당겨 오면([[well-ordered-set|정렬집합]]의 (5)의 (ii)) $\mathbb{Z}_{\ge 0}$의 보통의 순서가 정렬 순서이다. $a \mathrel{\varepsilon} b$이면 $a < b$이므로 [[well-founded-relation|정초 관계]]의 (4)의 (iii)과 (i)에 의해 $\varepsilon$은 정초이다. $\operatorname{pred}_\varepsilon(b) = \operatorname{pred}_\varepsilon(b')$이면 (i)에 의해 $b = b'$이므로 외연적이다.

(iii) $N(A) < 2^h$이고 $a \in A$이면 $2^a \le N(A) < 2^h$이므로 $a < h$이다. 거꾸로 $A$의 모든 원소가 $h$보다 작으면 $N(A) \le N(\{0, \dots, h - 1\})$이므로 $N(\{0, \dots, h - 1\}) = 2^h - 1$임을 보이면 된다. $h = 0$이면 양변이 $0$이다. $h$에서 성립하면 $N(\{0, \dots, h\}) = (2^h - 1) + 2^h = 2^{h+1} - 1$이다.

**2의 증명.** (1)의 (i)에 의해 $\mathbb{Z}_{\ge 0}$의 유한 부분집합 $A$마다 $\operatorname{pred}_\varepsilon(c) = A$인 $c$가 정확히 하나 있고, 그것은 $N(A)$이다. 따라서 (i)–(v)에서는 만들려는 부분집합이 유한집합인지만 보면 된다. $B = \operatorname{pred}_\varepsilon(b)$라 하자. $B$는 유한집합이다.

(i) $N(\emptyset) = 0$이므로 $\operatorname{pred}_\varepsilon(0) = \emptyset$이다. $\{b, b'\}$은 유한집합이다.

(ii) $x \mathrel{\varepsilon} a$이고 $a \mathrel{\varepsilon} b$이면 $x < a < b$이므로, 그런 $x$ 전체의 집합은 $\{x \in \mathbb{Z}_{\ge 0} : x < b\}$의 부분집합이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

(iii) $\operatorname{pred}_\varepsilon(x) \subseteq B$인 $x$ 전체의 집합은 (1)의 (i)에 의해 $\{N(A) : A \in \mathscr{P}(B)\}$이다. $\mathscr{P}(B)$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 유한집합이고, [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 그 상도 유한집합이다.

(iv) $B \cap S$는 유한집합 $B$의 부분집합이다.

(v) $F(B)$는 유한집합의 상이므로 유한집합이다.

(vi) $b \ne 0$이면 $b = N(B)$이므로 $B \ne \emptyset$이다. $\varepsilon$이 정초이므로 $B$의 $\varepsilon$-극소 원소 $a$가 있고, $x \mathrel{\varepsilon} a$이면 $x \notin B$이다.

**3의 증명.** $A = \operatorname{pred}_\varepsilon(a)$라 하면 $a < a$가 아니므로 $a \notin A$이고 $N(A \cup \{a\}) = N(A) + 2^a = a + 2^a$이다. (1)의 (i)에 의해 $\operatorname{pred}_\varepsilon(a + 2^a) = A \cup \{a\}$이다.

둘째 문장에서 말하는 $b$가 있다고 하자. $\operatorname{pred}_\varepsilon(b)$는 $0$을 원소로 갖는 유한집합이므로 가장 큰 원소 $a$를 갖는다. 그러면 $a + 2^a$도 $\operatorname{pred}_\varepsilon(b)$의 원소이고 $a + 2^a > a$이므로 $a$가 가장 크다는 것에 어긋난다.

**4의 증명.** $b \in I_n$이고 $a \mathrel{\varepsilon} b$이면 $a < b < |V_n|$이므로 $I_n$은 $\varepsilon$-닫힌 부분집합이다. $\in_{V_n}$이 정초이고 $\varepsilon$이 외연적이므로, [[extensional-well-founded-relation|외연적인 정초 관계]]의 (1)의 (i)에 의해 $V_n$에서 $I_n$으로의 동형사상은 많아야 하나이다.

*동형사상의 식.* $f_n : V_n \to I_n$이 동형사상이고 $x \in V_n$이라 하자. $V_n$은 추이적 집합이므로 $x \subseteq V_n$이고, $y \in x$이면 $f_n(y) \mathrel{\varepsilon} f_n(x)$이다. 거꾸로 $a \mathrel{\varepsilon} f_n(x)$이면 $I_n$이 닫혀 있으므로 $a = f_n(y)$인 $y \in V_n$이 있고 $y \in x$이다. 따라서 $\operatorname{pred}_\varepsilon(f_n(x)) = \{f_n(y) : y \in x\}$이고, (1)의 (i)에 의해
$$
f_n(x) = N(\{f_n(y) : y \in x\})
$$
이다. $f_n$이 단사이므로 합 (3)에 의해 이것은 $\sum_{y \in x} 2^{f_n(y)}$이다.

*있다.* $n$에 대한 [[mathematical-induction|수학적 귀납법]]을 쓴다. $V_0 = \emptyset$이고 $I_0 = \emptyset$이므로 $f_0 = \emptyset$이다. 동형사상 $f_n$이 있다고 하고 $h = |V_n|$이라 하자. $x \in V_{n+1} = \mathscr{P}(V_n)$에 대하여
$$
g(x) = N(\{f_n(y) : y \in x\})
$$
으로 두자. $f_n$이 전단사이므로 $x$를 상 $\{f_n(y) : y \in x\}$로 보내는 함수는 $\mathscr{P}(V_n)$에서 $\mathscr{P}(I_n)$으로의 전단사이다. (1)의 (i)과 (iii)에 의해 $N$은 $\mathscr{P}(I_n)$에서 $\{b \in \mathbb{Z}_{\ge 0} : b < 2^h\}$로의 전단사이다. $|V_{n+1}| = 2^h$이므로 이 집합은 $I_{n+1}$이다. 따라서 $g : V_{n+1} \to I_{n+1}$은 전단사이다.

$x \in V_n$이면 위의 식에 의해 $g(x) = f_n(x)$이다. $g$가 관계를 지키는지 보자. $x, z \in V_{n+1}$이라 하자. $\operatorname{pred}_\varepsilon(g(z)) = \{f_n(y) : y \in z\}$이다. $x \in z$이면 $z \subseteq V_n$이므로 $x \in V_n$이고 $g(x) = f_n(x)$는 이 집합의 원소이다. 거꾸로 $g(x) \mathrel{\varepsilon} g(z)$이면 $g(x) = f_n(y) = g(y)$인 $y \in z$가 있고, $g$가 단사이므로 $x = y \in z$이다. 따라서 $g$는 동형사상이고 $f_{n+1} = g$이며, $V_n$에서 $f_{n+1}$과 $f_n$의 값은 같다.
:::

## 예시와 반례

:::example[처음 여덟 수를 집합으로 읽기]
$0$부터 $7$까지의 수 $b$에서 $1$인 자리의 번호를 모으고, $b$에 대응하는 집합, 곧 (4)의 $f_n$으로 $f_n(x) = b$인 $x$를 적으면 다음과 같습니다. 예를 들어 $5$는 이진법으로 $101$입니다.

| $b$ | $\operatorname{pred}_\varepsilon(b)$ | 집합 $x$ |
|---|---|---|
| $0$ | $\emptyset$ | $\emptyset$ |
| $1$ | $\{0\}$ | $\{\emptyset\}$ |
| $2$ | $\{1\}$ | $\{\{\emptyset\}\}$ |
| $3$ | $\{0, 1\}$ | $\{\emptyset, \{\emptyset\}\}$ |
| $4$ | $\{2\}$ | $\{\{\{\emptyset\}\}\}$ |
| $5$ | $\{0, 2\}$ | $\{\emptyset, \{\{\emptyset\}\}\}$ |
| $6$ | $\{1, 2\}$ | $\{\{\emptyset\}, \{\{\emptyset\}\}\}$ |
| $7$ | $\{0, 1, 2\}$ | $\{\emptyset, \{\emptyset\}, \{\{\emptyset\}\}\}$ |

$0, 1, 2, 3$은 $V_3$의 원소 넷에, $0$부터 $15$까지는 $V_4$의 원소 열여섯에 대응합니다.
:::

:::example[폰 노이만 서수의 수]
$\nu_{k+1} = \nu_k \cup \{\nu_k\}$이므로 (3)에 의해 $\nu_k$에 대응하는 수를 $a$라 하면 $\nu_{k+1}$에 대응하는 수는 $a + 2^a$입니다. $\nu_0$의 $0$에서 시작하면 $\nu_1$은 $0 + 2^0 = 1$, $\nu_2$는 $1 + 2^1 = 3$, $\nu_3$은 $3 + 2^3 = 11$, $\nu_4$는 $11 + 2^{11} = 2059$입니다. $11 = 2^0 + 2^1 + 2^3$이므로 $\operatorname{pred}_\varepsilon(11) = \{0, 1, 3\}$이고, 이것은 $\nu_3$의 원소가 $\nu_0, \nu_1, \nu_2$라는 것과 맞습니다.
:::

:::example[합집합과 멱집합]
$b = 6$이면 $\operatorname{pred}_\varepsilon(6) = \{1, 2\}$입니다. $\operatorname{pred}_\varepsilon(1) = \{0\}$이고 $\operatorname{pred}_\varepsilon(2) = \{1\}$이므로 (2)의 (ii)의 수는 $u = 2^0 + 2^1 = 3$입니다. $\{1, 2\}$의 부분집합 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$에 대응하는 수는 $0$, $2$, $4$, $6$이므로 (iii)의 수는 $p = 2^0 + 2^2 + 2^4 + 2^6 = 85$입니다.
:::

:::counterexample[무한 부분집합은 어떤 수의 자리가 아니다]
짝수 전체의 집합 $\{0, 2, 4, \dots\}$는 $\mathbb{Z}_{\ge 0}$의 부분집합이지만 $\operatorname{pred}_\varepsilon(b)$ 꼴이 아닙니다. $\operatorname{pred}_\varepsilon(b)$는 늘 유한집합이기 때문입니다. (2)의 (iv)는 $S$가 무한집합이어도 성립하지만, 만들어지는 것은 $S$ 자체가 아니라 $\operatorname{pred}_\varepsilon(b) \cap S$입니다.
:::

## 확인 질문

:::check[$\operatorname{pred}_\varepsilon(b) \subseteq \operatorname{pred}_\varepsilon(b')$이면 $b \le b'$인가? 거꾸로는 어떤가?]
앞의 것은 성립합니다. $b = N(\operatorname{pred}_\varepsilon(b))$이고 더 큰 집합 위에서 양수를 더하면 합이 작아지지 않기 때문입니다. 거꾸로는 성립하지 않습니다. $1 \le 2$이지만 $\operatorname{pred}_\varepsilon(1) = \{0\}$은 $\operatorname{pred}_\varepsilon(2) = \{1\}$의 부분집합이 아닙니다.
:::

:::check[$a \mathrel{\varepsilon} b$이고 $b \mathrel{\varepsilon} c$이면 $a \mathrel{\varepsilon} c$인가?]
아닐 수 있습니다. $0 \mathrel{\varepsilon} 1$이고 $1 \mathrel{\varepsilon} 2$이지만 $2 = 2^1$의 $2^0$ 자리는 $0$이므로 $0 \mathrel{\varepsilon} 2$가 아닙니다. 집합으로 읽으면 $\emptyset \in \{\emptyset\} \in \{\{\emptyset\}\}$이지만 $\emptyset \notin \{\{\emptyset\}\}$이라는 것입니다.
:::

:::check[수 $16$에 대응하는 집합은 $V_4$의 원소인가?]
아닙니다. $V_4$의 원소에 대응하는 수는 $0$부터 $15$까지입니다. $16 = 2^4$이므로 대응하는 집합은 $4$에 대응하는 집합 하나를 원소로 갖는 $\{\{\{\{\emptyset\}\}\}\}$이고, 이것은 $V_5$의 원소입니다.
:::
