---
title: 유한 불 대수의 구조 정리
title_en: Structure of Finite Boolean Algebras
aliases: [유한 불 대수의 표현 정리, 유한 불 대수의 분류, 원자로 나타내기, classification of finite Boolean algebras, representation of finite Boolean algebras]
kind: theorem
field: logic-foundations
msc: ["06E05"]
level: undergrad
summary: 유한 불 대수는 그 원자들의 집합의 멱집합과 동형이다. 그래서 원소의 개수는 2의 거듭제곱이고, 원소의 개수가 같은 유한 불 대수는 모두 동형이다.
requires: [set, subset, set-operations, power-set, function, injective-surjective-bijective, inverse-function, finite-set, natural-numbers-are-infinite, subset-of-finite-set, disjoint-union-count, number-of-elements-is-unique, number-of-functions, well-ordering-principle, bounds-in-a-partially-ordered-set, boolean-algebra, boolean-algebra-examples, order-of-a-boolean-algebra, boolean-algebra-isomorphism, atom-of-a-boolean-algebra]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.4절 정리 theorem-atom-join, S134.xml:55–58, 정리 theorem-boolean-set-isomorphism과 따름정리 둘, S134.xml:79–101, 연습문제 1번, 3번, 4번, 5번, 7번, S134.xml:110–253; 13.5절, S135.xml:6–9, 41–49"
    checked: original
    note: "첫 정리가 (2)이고 출처는 증명 없이 적는다. 둘째 정리가 (1)인데 원자의 집합에 그 상한을 대응시키는 함수를 적고 동형이라는 것은 독자에게 맡긴다. 첫 따름정리가 (3)이고, 둘째 따름정리는 (4)의 둘째 문장 가운데 원소의 개수가 같으면 동형이라는 쪽이다. 출처는 원소의 개수가 2ⁿ 이라고 할 때 n 을 양의 정수로 적는다. 이 항목은 0 = 1 인 불 대수를 허락하므로 지수가 0일 수 있다. 연습문제 1번과 3번은 30의 약수에서 정리를 확인하게 한다(예시 '30의 약수를 원자로 나타내기'). 13.5절은 원소가 2ⁿ 개인 불 대수를 모두 0과 1의 길이 n인 열로 나타낼 수 있다고 적는다((4)의 첫 문장). 13.4절 연습문제 5번은 원소가 3개인 불 대수가 없음을 정리를 쓰지 않고 보이게 한다. 그 문제의 첫 문장은 원소의 개수가 3, 5, 6, 7, 9처럼 2ⁿ 꼴이 아닌 불 대수가 없다고 적는다. 원소가 12개인 경우를 묻는 확인 질문과 같은 발상이다. 연습문제 4번은 원소가 16개이고 {1, 2, 3, 4, 5, 6, 7}의 부분집합들로 된 불 대수를 찾게 한다. 예시 '원소가 네 개인 부분 불 대수'와 같은 발상이다. 반례 '유한하지 않으면 멱집합과 동형이 아닐 수 있다'의 불 대수는 연습문제 7번의 답에 나오는 집합족이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
불 대수의 순서와 상한 $\bigvee T$, $\bigvee \emptyset = 0$은 [[order-of-a-boolean-algebra|불 대수의 순서]]의 것이고, 원자와 $\operatorname{At}(B)$는 [[atom-of-a-boolean-algebra|불 대수의 원자]], 동형은 [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 것이다. 멱집합은 합집합, 교집합, 여집합으로 불 대수이고 $\{0, 1\}^m$은 자리마다 계산하는 연산으로 불 대수이다([[boolean-algebra-examples|불 대수의 예]]의 (1)과 (2)).

$B$가 [[boolean-algebra|불 대수]]이고 [[finite-set|유한집합]]이라 하자. $b \in B$에 대하여
$$
\varphi(b) = \{p \in \operatorname{At}(B) : p \le b\}
$$
라 하자. 다음이 성립한다.

1. $\varphi$는 $B$에서 멱집합 $\mathscr{P}(\operatorname{At}(B))$로의 동형이고, 그 역함수는 $T \subseteq \operatorname{At}(B)$에 $\bigvee T$를 대응시키는 함수이다.
2. (원자로 나타내기) 모든 $b \in B$에 대하여 $b = \bigvee \varphi(b)$이다. 또 $T \subseteq \operatorname{At}(B)$이고 $b = \bigvee T$이면 $T = \varphi(b)$이다. 곧 $B$의 원소는 모두 원자들의 상한이고, 그렇게 쓰는 원자의 집합은 하나뿐이다.
3. (원소의 개수) $|B| = 2^{|\operatorname{At}(B)|}$이다.
4. (분류) $m = |\operatorname{At}(B)|$이면 $B$는 $\{0, 1\}^m$과 동형이다. $C$도 불 대수이고 유한집합일 때, $B$와 $C$가 동형인 것은 정확히 $|B| = |C|$일 때이다.
:::

:::english
Let $B$ be a Boolean algebra that is a finite set. For $b \in B$ put
$$
\varphi(b) = \{p \in \operatorname{At}(B) : p \le b\},
$$
where $\operatorname{At}(B)$ is the set of atoms of $B$. Power sets are Boolean algebras under union, intersection and complement, and $\{0, 1\}^m$ is a Boolean algebra under the operations computed in each position; $\bigvee T$ denotes the supremum of $T$, and $\bigvee \emptyset = 0$. The following hold.

1. $\varphi$ is an isomorphism from $B$ to the power set $\mathscr{P}(\operatorname{At}(B))$, and its inverse is the function assigning $\bigvee T$ to $T \subseteq \operatorname{At}(B)$.
2. (representation by atoms) $b = \bigvee \varphi(b)$ for every $b \in B$. Moreover, if $T \subseteq \operatorname{At}(B)$ and $b = \bigvee T$, then $T = \varphi(b)$. That is, every element of $B$ is a supremum of atoms, and the set of atoms used is unique.
3. (number of elements) $|B| = 2^{|\operatorname{At}(B)|}$.
4. (classification) If $m = |\operatorname{At}(B)|$, then $B$ is isomorphic to $\{0, 1\}^m$. If $C$ is also a Boolean algebra that is a finite set, then $B$ and $C$ are isomorphic precisely when $|B| = |C|$.
:::

## 직관

$\operatorname{Div}(30)$의 원자는 $2$, $3$, $5$이고, $6$은 그 가운데 $2$와 $3$의 상한입니다. $6$을 아는 것은 "$2$는 들어 있고 $3$도 들어 있고 $5$는 없다"를 아는 것과 같습니다. 이 정리는 아무 유한 불 대수에서나 그렇다고 말합니다. 공리에는 원소의 정체에 대한 말이 한마디도 없었는데, 유한하기만 하면 결국 어떤 집합의 부분집합 전체와 똑같이 생겼다는 것입니다.

증명의 줄거리는 원소 $b$를 그 아래의 원자들로 "사진 찍는" 것입니다. 원자는 점처럼 행동하므로 연산은 사진에서 합집합, 교집합, 여집합으로 찍힙니다. 서로 다른 두 원소는 사진도 다릅니다. 둘의 차이 안에 원자가 하나는 들어 있기 때문이고, 여기서 유한하다는 가정을 씁니다.

결과는 생각보다 강합니다. 원소가 $8$개인 불 대수는 이름만 다를 뿐 하나이고, 원소가 $6$개인 불 대수는 없습니다. 공리 다섯 쌍을 만족하는 연산표를 아무리 찾아도 나오지 않습니다.

순서에서 출발하는 넓은 정리는 [[birkhoff-representation-theorem|비르코프의 표현 정리]]입니다. 여원이 없어도 되는 대신 집합족이 부분집합 전체가 아닐 수 있습니다.

:::figure{name="structure-of-finite-boolean-algebras" alt="30의 약수 여덟 개의 하세 그림. 칸마다 약수, 2와 3과 5의 부분집합, 0과 1의 길이 3인 열이 세 줄로 적혀 있다. b가 6일 때로, 6의 칸에 파란 테두리가 있고 그 아래의 원자 2와 3의 칸이 주황으로 칠해져 있다."}
$\operatorname{Div}(30)$의 하세 그림입니다. 칸마다 위에서부터 약수 $d$, $\varphi(d) \in \mathscr{P}(\{2, 3, 5\})$, 그리고 $2$, $3$, $5$가 들어 있는지를 차례로 적은 $\{0, 1\}^3$의 원소가 있습니다. $b$(파란 테두리)를 고르면 그 아래의 원자가 주황 칸으로 나타나고, 그 원자들의 집합이 $\varphi(b)$입니다. 세 불 대수는 이름만 다르고 그림이 같습니다.
:::

## 증명

:::idea
원자가 연산과 어떻게 어울리는지는 이미 압니다. 그것이 $\varphi$가 준동형이라는 말입니다. $a$가 $b$의 아래에 있지 않으면 $a \wedge b'$이 $0$이 아니므로 그 아래의 원자가 둘을 가릅니다. 거꾸로 원자들을 모아 만든 $\bigvee T$의 아래에는 $T$의 원자만 있습니다.
:::

:::hint
$a \ne b$이면 $a \le b$와 $b \le a$ 가운데 하나는 성립하지 않습니다.
:::

:::hint
원자 $p$가 $\bigvee T$의 아래에 있으면 어떤 $q \in T$의 아래에 있습니다. 원자가 원자의 아래에 있으면 둘은 같습니다.
:::

:::proof
$A = \operatorname{At}(B)$라 하자. $A \subseteq B$이므로 $A$와 그 부분집합은 모두 유한집합이고([[subset-of-finite-set|유한집합의 부분집합]]의 (1)) 상한을 갖는다([[order-of-a-boolean-algebra|불 대수의 순서]]의 (5)의 (i)). "원자 ($k$)"는 [[atom-of-a-boolean-algebra|불 대수의 원자]]의 ($k$)를 가리킨다.

**(1)의 증명.** 준동형: $a, b \in B$라 하자. $p \in A$에 대하여 원자 (2)의 (i)에 의해 $p \le a \vee b$인 것은 $p \le a$이거나 $p \le b$인 것이므로 $\varphi(a \vee b) = \varphi(a) \cup \varphi(b)$이다. 원자 (2)의 (iii)에 의해 $p \le b'$인 것은 $p \le b$가 아닌 것이므로 $\varphi(b') = A - \varphi(b)$이다. 따라서 [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (2)에 의해 $\varphi$는 준동형이다.

단사: $a, b \in B$이고 $a \ne b$라 하자. $a \le b$이고 $b \le a$이면 $a = b$이므로 둘 가운데 하나는 성립하지 않는다. 성립하지 않는 것이 $x \le y$라 하자($x = a$, $y = b$이거나 $x = b$, $y = a$이다). 불 대수의 순서의 (1)에 의해 $x \wedge y' \ne 0$이고, 원자 (4)에 의해 $p \le x \wedge y'$인 원자 $p$가 있다. 원자 (2)의 (ii)에 의해 $p \le x$이고 $p \le y'$이며, 원자 (2)의 (iii)에 의해 $p \le y$는 성립하지 않는다. 그래서 $p \in \varphi(x)$이고 $p \notin \varphi(y)$이므로 $\varphi(a) \ne \varphi(b)$이다.

전사: $T \subseteq A$라 하고 $t = \bigvee T$라 하자. $p \in A$에 대하여 원자 (2)의 (iv)에 의해 $p \le t$인 것은 정확히 $p \le q$인 $q \in T$가 있을 때이다. $p$와 $q$가 원자이므로 $p \le q$이면 $p = q$이고(원자 (3)), $p = q$이면 $p \le q$이다. 그래서 $p \le t$인 것은 정확히 $p \in T$일 때이다. 곧
$$
\varphi\bigl(\textstyle\bigvee T\bigr) = T
$$
이다. 이것을 (가)라 하자. 따라서 $\varphi$는 전사이고 동형이다. (가)의 양쪽에 [[inverse-function|역함수]]를 적용하면 $\varphi^{-1}(T) = \bigvee T$이다.

**(2)의 증명.** (1)에 의해 $b = \varphi^{-1}(\varphi(b)) = \bigvee \varphi(b)$이다. $T \subseteq A$이고 $b = \bigvee T$이면 (가)에 의해 $\varphi(b) = T$이다.

**(3)의 증명.** $\varphi$는 $B$에서 $\mathscr{P}(A)$로의 전단사이므로 $|B| = |\mathscr{P}(A)|$이고([[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 2), $|\mathscr{P}(A)| = 2^{|A|}$이다([[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)).

**(4)의 증명.** $|A| = m$이므로 전단사 $\{1, \dots, m\} \to A$가 있고, 그 역함수 $\alpha : A \to \{1, \dots, m\}$도 전단사이다([[finite-set|유한집합과 원소의 개수]]의 (F3)). $\varphi$와, $\alpha$가 주는 동형 $\mathscr{P}(A) \to \mathscr{P}(\{1, \dots, m\})$과, $S$에 $c_S$를 대응시키는 동형 $\mathscr{P}(\{1, \dots, m\}) \to \{0, 1\}^m$을 차례로 합성하면 $B$에서 $\{0, 1\}^m$으로의 동형이다([[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (4)의 (ii), (i)과 (1)).

$B$와 $C$가 동형이면 전단사 $B \to C$가 있으므로 $|B| = |C|$이다. 거꾸로 $|B| = |C|$라 하고 $m = |\operatorname{At}(B)|$, $k = |\operatorname{At}(C)|$라 하자. (3)에 의해 $2^m = 2^k$이다. $m = k$임을 보인다. $m < k$라고 가정하면 $\{1, \dots, m\} \subseteq \{1, \dots, k\}$이므로 $\mathscr{P}(\{1, \dots, m\}) \subseteq \mathscr{P}(\{1, \dots, k\})$이고, $k \notin \{1, \dots, m\}$이므로 $\{1, \dots, k\}$는 뒤의 것의 원소이지만 앞의 것의 원소가 아니다. [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $2^m < 2^k$가 되어 모순이다. $k < m$이라고 가정하면 $m$과 $k$의 자리를 바꾼 같은 논증으로 $2^k < 2^m$이 되어 모순이다. 따라서 $m = k$이고([[well-ordering-principle|정렬 원리]]의 (Z5)), $B$와 $C$는 모두 $\{0, 1\}^m$과 동형이다. 동형의 역함수와 합성이 동형이므로 $B$와 $C$는 동형이다.
:::

## 예시와 반례

:::example[30의 약수를 원자로 나타내기]
$\operatorname{Div}(30)$의 원자는 $2$, $3$, $5$이고 $d \le e$는 $d \mid e$입니다. $\varphi(d)$는 $d$를 나누는 원자의 집합입니다.

| $d$ | $\varphi(d)$ | $d$ | $\varphi(d)$ |
|---|---|---|---|
| $1$ | $\emptyset$ | $6$ | $\{2, 3\}$ |
| $2$ | $\{2\}$ | $10$ | $\{2, 5\}$ |
| $3$ | $\{3\}$ | $15$ | $\{3, 5\}$ |
| $5$ | $\{5\}$ | $30$ | $\{2, 3, 5\}$ |

부분집합 여덟 개가 한 번씩 나오고 $|\operatorname{Div}(30)| = 8 = 2^3$입니다. 예를 들어 $10 = 2 \vee 5$이고, 원자들의 상한으로 쓰는 다른 방법은 없습니다.
:::

:::example[원소가 네 개인 부분 불 대수]
$C = \{\emptyset, \{1, 2\}, \{3, 4\}, \{1, 2, 3, 4\}\}$는 $\mathscr{P}(\{1, 2, 3, 4\})$의 부분 불 대수이고, 원자는 $\{1, 2\}$와 $\{3, 4\}$입니다. $|C| = 4 = 2^2$이므로 (4)에 의해 $\{0, 1\}^2$과 동형입니다. 동형 하나는 $\emptyset$, $\{1, 2\}$, $\{3, 4\}$, $\{1, 2, 3, 4\}$를 차례로 $00$, $10$, $01$, $11$로 보내는 것입니다.
:::

:::counterexample[유한하지 않으면 멱집합과 동형이 아닐 수 있다]
$\mathbb{N}$의 부분집합 가운데 유한하거나 여집합이 유한한 것 전체의 불 대수 $\mathrm{FC}(\mathbb{N})$은 어떤 집합 $Y$의 멱집합과도 동형이 아닙니다.

동형 $f : \mathrm{FC}(\mathbb{N}) \to \mathscr{P}(Y)$가 있다고 합시다. $T = \{\{2n\} : n \in \mathbb{N}\}$이라 하면, $\mathscr{P}(Y)$에서는 $Y$의 부분집합으로 된 모든 집합이 상한을 가지므로([[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (10)의 (ii)) $f(T)$의 상한이 있고, 그것은 어떤 $S \in \mathrm{FC}(\mathbb{N})$에 대하여 $f(S)$입니다. [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (3)의 (iii)에 의해 $S$는 $T$의 상한입니다.

$S$는 짝수인 자연수를 모두 원소로 갖습니다. 짝수인 자연수의 집합은 $n$에 $2n$을 대응시키는 전단사로 $\mathbb{N}$과 짝지어지고 $\mathbb{N}$은 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합은 무한집합이다]]의 1) $S$는 무한집합입니다. 따라서 $\mathbb{N} - S$가 유한집합입니다. 홀수인 자연수의 집합도 $n$에 $2n - 1$을 대응시키는 전단사로 $\mathbb{N}$과 짝지어져 무한집합이므로 $\mathbb{N} - S$에 모두 들어갈 수는 없고, $k \in S$인 홀수 $k$가 있습니다.

$R = S - \{k\}$라 합시다. $\mathbb{N} - R = (\mathbb{N} - S) \cup \{k\}$는 유한집합이므로([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)) $R \in \mathrm{FC}(\mathbb{N})$이고, $R$은 여전히 짝수를 모두 가지므로 $T$의 상계입니다. 그런데 $S \subseteq R$이 아니므로 $S$는 $T$의 상한이 아닙니다. 모순입니다.
:::

## 확인 질문

:::check[원소가 12개인 불 대수가 있는가?]
없습니다. 유한 불 대수의 원소의 개수는 (3)에 의해 $2^m$($m \ge 0$) 꼴인데, $2^3 = 8 < 12 < 16 = 2^4$이므로 $12$는 그 꼴이 아닙니다.
:::

:::check[원소가 하나뿐인 불 대수에서 정리는 무엇을 말하는가?]
$0 = 1$이고 $0$ 말고는 원소가 없으므로 원자가 없습니다. $\operatorname{At}(B) = \emptyset$이고 $\mathscr{P}(\emptyset) = \{\emptyset\}$이므로 $|B| = 2^0 = 1$입니다. $0 = \bigvee \emptyset$은 하나뿐인 원소를 원자들의 상한으로 쓴 것입니다.
:::

:::check[원소가 16개인 불 대수에서 정확히 두 원자의 상한인 원소는 몇 개인가?]
$2^4 = 16$이므로 원자는 $4$개입니다. (2)에 의해 서로 다른 두 원자의 상한은 원자 둘짜리 집합과 하나씩 짝지어집니다. 원자를 $p, q, r, s$라 하면 $\{p, q\}$, $\{p, r\}$, $\{p, s\}$, $\{q, r\}$, $\{q, s\}$, $\{r, s\}$의 여섯 개입니다.
:::
