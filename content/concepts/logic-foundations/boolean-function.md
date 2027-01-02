---
title: 불 함수의 불 대수
title_en: The Boolean Algebra of Boolean Functions
aliases: [불 함수, n변수 불 함수, 진리표로 주어진 함수, Boolean function, switching function]
kind: theorem
field: logic-foundations
msc: ["06E30"]
level: undergrad
summary: 0과 1의 길이 n인 열마다 0이나 1을 정해 주는 함수를 n변수 불 함수라 한다. 그 전체는 값마다 하는 계산으로 불 대수이고, 2의 2ⁿ제곱 개이며, 값이 1인 점들의 집합으로 정해진다. 변수는 자리의 값을 읽는 불 함수이다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, finite-set, number-of-elements-is-unique, number-of-functions, boolean-algebra, boolean-algebra-examples, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-algebra-isomorphism]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.6절 정의 Boolean Expression과 그 뒤의 글, S136.xml:7–16, 예 Two variables over B₂, S136.xml:18–53, 함수의 개수를 세는 글, S136.xml:54–57과 88–89, 연습문제 1번, S136.xml:144–213, 연습문제 2번의 (d), S136.xml:221; 3.3절 연습문제 5번과 그 답, S33.xml:213–218"
    checked: original
    note: "출처는 불 대수 B에 값을 갖는 식을 먼저 정하고 식으로 정해지는 함수 Bᵏ → B를 불 함수라 한다. 이 항목은 {0, 1}에서만 다루고, 식을 거치지 않고 {0, 1}ⁿ에서 {0, 1}로의 모든 함수를 불 함수라 한다. {0, 1}에서는 두 뜻이 같다는 것을 출처도 같은 절에서 적는다. 출처는 변수를 B의 값을 갖는 문자로 두고, 이 항목은 자리의 값을 읽는 함수로 둔다. 2변수 함수가 16개라는 것과 k변수 함수가 2의 2ᵏ제곱 개라는 것((2))이 여기 있다. 연습문제 1번은 2변수 함수 16개를 모두 적게 하고, 2번의 (d)는 3변수 함수의 개수를 묻는다. 반례 '모양이 다른 두 식'은 x₁ ∨ x₂와 (x₁ ∧ x₂′) ∨ x₂가 같은 함수라는 출처의 보기와 같은 발상이고, 거기서 견주는 x₁ ∨ x₂′와 (x₁′ ∧ x₂)′처럼 드 모르간 법칙으로 이어진 두 식 x₁′ ∨ x₂′와 (x₁ ∧ x₂)′도 연습문제 1번의 (c)에 같은 함수로 나온다(S136.xml:152–153, 답 207–208). 3.3절 연습문제 5번은 두 명제로 만든 서로 동치가 아닌 명제가 16개까지라는 것을 진리표의 줄마다 값을 고르는 방법으로 센다((2)의 n = 2)."
  - ref: barak-introduction-tcs
    loc: "Extended example: Computing XOR from AND, OR, and NOT, lec_03_computation.md:224–265; 함수의 개수, lec_04_code_and_data.md:146, lec_03a_computing_every_function.md:733"
    checked: original
    note: "예시 '스위치가 둘인 복도의 전등'의 함수는 여기의 XOR과 같은 함수이고, 논리곱과 논리합과 부정으로 나타내는 식도 출처의 (a와 b의 논리합)과 (논리곱의 부정)의 논리곱과 같은 식이다. n변수 불 함수가 2의 2ⁿ제곱 개라는 것((2))과, 함수마다 그것을 계산하는 회로가 여럿이라는 것도 나중의 두 곳에 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
불 대수 $\{0, 1\}$의 연산 $\vee$, $\wedge$, ${}'$은 [[boolean-algebra|불 대수]]의 (1)의 표로 정한 것이다. $0$을 거짓, $1$을 참으로 읽으면 차례로 "또는", "그리고", "아니다"이다. $n \ge 1$이 정수라 하자. $\{0, 1\}^n$은 $0$과 $1$로 된 길이 $n$인 열 전체의 집합이고, 그 원소를 **점**이라고도 부른다. 점 $a$의 $i$번째 항을 $a_i$로 써서 $a = (a_1, \dots, a_n)$으로 적고, 짧게 $a_1 a_2 \dots a_n$으로 붙여 적기도 한다. 이를테면 $011$은 $(0, 1, 1)$이다.

[[function|함수]] $f : \{0, 1\}^n \to \{0, 1\}$을 **$n$변수 불 함수**(Boolean function of $n$ variables)라 하고, 그 전체의 집합을 $\mathrm{BF}_n$으로 쓴다. $f(a)$를 $f(a_1, \dots, a_n)$으로도 쓴다. $1 \le i \le n$인 정수 $i$에 대하여 점 $a$에 그 $i$번째 항 $a_i$를 대응시키는 불 함수를 $x_i \in \mathrm{BF}_n$으로 쓰고 **변수**(variable)라 한다. 곧
$$
x_i(a) = a_i
$$
이다.

다음이 성립한다. 아래에서 $f, g \in \mathrm{BF}_n$이다.

1. (불 대수) $\mathrm{BF}_n$은 점마다 $\{0, 1\}$에서 계산하는 연산
   $$
   \begin{aligned}
   (f \vee g)(a) &= f(a) \vee g(a), \\
   (f \wedge g)(a) &= f(a) \wedge g(a), \\
   f'(a) &= f(a)'
   \end{aligned}
   $$
   과 모든 값이 $0$인 함수 $0$, 모든 값이 $1$인 함수 $1$로 불 대수이다. 그래서 변수와 연산으로 적은 $x_1 \vee x_2'$ 같은 식은 $\mathrm{BF}_n$의 원소 하나를 나타낸다. 이 불 대수의 [[order-of-a-boolean-algebra|순서]]와 상한, 하한은 다음과 같다.
   - (i) $f \le g$인 것은 정확히 $f(a) = 1$인 모든 점 $a$에서 $g(a) = 1$일 때이다.
   - (ii) 모든 $T \subseteq \mathrm{BF}_n$은 상한 $\bigvee T$와 하한 $\bigwedge T$를 갖는다. 점 $a$에서 $(\bigvee T)(a) = 1$인 것은 정확히 $t(a) = 1$인 $t \in T$가 있을 때이고, $(\bigwedge T)(a) = 1$인 것은 정확히 모든 $t \in T$에서 $t(a) = 1$일 때이다. 특히 $\bigvee \emptyset = 0$이고 $\bigwedge \emptyset = 1$이다.
2. (개수) 점은 $2^n$개 있고, $n$변수 불 함수는 $2^{2^n}$개 있다. 곧 $|\mathrm{BF}_1| = 4$, $|\mathrm{BF}_2| = 16$, $|\mathrm{BF}_3| = 256$이다.
3. (값이 $1$인 점들) $f$에 [[image-and-preimage|역상]] $f^{-1}(\{1\}) = \{a \in \{0, 1\}^n : f(a) = 1\}$을 대응시키는 것은 $\mathrm{BF}_n$에서 멱집합 $\mathscr{P}(\{0, 1\}^n)$으로의 [[boolean-algebra-isomorphism|동형]]이다. 특히 다음이 성립한다.
   - (i) 점들의 집합 $S \subseteq \{0, 1\}^n$마다 $f^{-1}(\{1\}) = S$인 $f \in \mathrm{BF}_n$이 정확히 하나 있다.
   - (ii) $f \vee g$, $f \wedge g$, $f'$의 값이 $1$인 점들의 집합은 차례로 $f^{-1}(\{1\}) \cup g^{-1}(\{1\})$, $f^{-1}(\{1\}) \cap g^{-1}(\{1\})$, $\{0, 1\}^n - f^{-1}(\{1\})$이다.
   - (iii) $f \le g$인 것은 정확히 $f^{-1}(\{1\}) \subseteq g^{-1}(\{1\})$일 때이다.
4. (변수) $x_i(a) = 1$인 것은 정확히 $a_i = 1$일 때이고, $x_i'(a) = 1$인 것은 정확히 $a_i = 0$일 때이다. $x_1, \dots, x_n$은 서로 다르고, 어느 것도 상수함수 $0$, $1$이 아니다.
:::

:::english
The operations $\vee$, $\wedge$, ${}'$ of the Boolean algebra $\{0, 1\}$ are those given by its table; reading $0$ as false and $1$ as true, they are "or", "and" and "not". Let $n \ge 1$ be an integer. The set $\{0, 1\}^n$ consists of all sequences of $0$s and $1$s of length $n$, and its elements are also called **points**. The $i$-th term of a point $a$ is written $a_i$, so that $a = (a_1, \dots, a_n)$; for short we also write $a_1 a_2 \dots a_n$. For example, $011$ is $(0, 1, 1)$.

A function $f : \{0, 1\}^n \to \{0, 1\}$ is called a **Boolean function of $n$ variables**, and the set of all of them is written $\mathrm{BF}_n$. We also write $f(a_1, \dots, a_n)$ for $f(a)$. For an integer $i$ with $1 \le i \le n$, the Boolean function that assigns to a point $a$ its $i$-th term $a_i$ is written $x_i \in \mathrm{BF}_n$ and called a **variable**. That is,
$$
x_i(a) = a_i .
$$

The following hold, where $f, g \in \mathrm{BF}_n$.

1. (Boolean algebra) $\mathrm{BF}_n$ is a Boolean algebra under the operations computed in $\{0, 1\}$ at each point,
   $$
   \begin{aligned}
   (f \vee g)(a) &= f(a) \vee g(a), \\
   (f \wedge g)(a) &= f(a) \wedge g(a), \\
   f'(a) &= f(a)',
   \end{aligned}
   $$
   with the function $0$ all of whose values are $0$ and the function $1$ all of whose values are $1$. Hence an expression written with variables and operations, such as $x_1 \vee x_2'$, denotes an element of $\mathrm{BF}_n$. The order, suprema and infima of this Boolean algebra are as follows.
   - (i) $f \le g$ precisely when $g(a) = 1$ at every point $a$ with $f(a) = 1$.
   - (ii) Every $T \subseteq \mathrm{BF}_n$ has a supremum $\bigvee T$ and an infimum $\bigwedge T$. At a point $a$, $(\bigvee T)(a) = 1$ precisely when there is $t \in T$ with $t(a) = 1$, and $(\bigwedge T)(a) = 1$ precisely when $t(a) = 1$ for every $t \in T$. In particular $\bigvee \emptyset = 0$ and $\bigwedge \emptyset = 1$.
2. (number) There are $2^n$ points and $2^{2^n}$ Boolean functions of $n$ variables. That is, $|\mathrm{BF}_1| = 4$, $|\mathrm{BF}_2| = 16$ and $|\mathrm{BF}_3| = 256$.
3. (the points with value $1$) Assigning to $f$ the preimage $f^{-1}(\{1\}) = \{a \in \{0, 1\}^n : f(a) = 1\}$ is an isomorphism from $\mathrm{BF}_n$ to the power set $\mathscr{P}(\{0, 1\}^n)$. In particular the following hold.
   - (i) For every set of points $S \subseteq \{0, 1\}^n$ there is exactly one $f \in \mathrm{BF}_n$ with $f^{-1}(\{1\}) = S$.
   - (ii) The sets of points at which $f \vee g$, $f \wedge g$ and $f'$ take the value $1$ are, respectively, $f^{-1}(\{1\}) \cup g^{-1}(\{1\})$, $f^{-1}(\{1\}) \cap g^{-1}(\{1\})$ and $\{0, 1\}^n - f^{-1}(\{1\})$.
   - (iii) $f \le g$ precisely when $f^{-1}(\{1\}) \subseteq g^{-1}(\{1\})$.
4. (variables) $x_i(a) = 1$ precisely when $a_i = 1$, and $x_i'(a) = 1$ precisely when $a_i = 0$. The variables $x_1, \dots, x_n$ are distinct, and none of them is a constant function $0$ or $1$.
:::

## 직관

방에 스위치가 세 개 있고 전등이 하나 있습니다. 내려간 스위치를 $0$, 올라간 스위치를 $1$로 적으면 스위치의 상태는 $011$ 같은 길이 $3$인 열입니다. 어느 상태에서 불이 켜지는지를 모두 정해 둔 것이 3변수 불 함수입니다. 상태는 $2^3 = 8$가지이고, 상태마다 켤지 끌지를 따로 정할 수 있으므로 정하는 방법은 $2^8 = 256$가지입니다. (2)는 이것을 $n$개의 스위치에 대해 말한 것입니다.

불 함수를 적는 방법은 셋입니다. 점마다 값을 적은 표(진리표), 불이 켜지는 점만 모은 집합, 그리고 $x_1 \vee x_2'$ 같은 식입니다. 표와 집합은 함수마다 하나뿐입니다((3)의 (i)). 식은 그렇지 않아서 같은 함수를 여러 식으로 적을 수 있습니다.

여기서 $x_1$은 모르는 수가 아니라 "첫째 스위치의 상태를 읽는다"는 함수입니다. 이렇게 두면 $x_1 \vee x_2'$은 함수 둘로 계산한 또 하나의 함수이고, 식의 등호는 함수가 같다는 말이 됩니다. 점 $a$에서의 값은 $x_i$ 자리에 $a_i$를 넣어 계산하면 됩니다. 불 대수의 법칙은 $\mathrm{BF}_n$에서도 성립하므로 함수를 계산할 때 그대로 쓸 수 있습니다.

불 함수라는 말은 [[sensitivity-of-boolean-functions|불 함수의 감도와 차수]]에도 나옵니다. 같은 뜻이고, 거기서는 값을 실수로 보고 다항식으로 나타냅니다.

## 증명

:::idea
$\mathrm{BF}_n$은 불 대수 $\{0, 1\}$에 값을 갖는 함수 전체의 집합이므로, 값마다 계산하는 불 대수에 대한 일반 사실을 정의역이 $\{0, 1\}^n$인 경우에 읽으면 됩니다.
:::

:::hint
$\{0, 1\}^n$의 원소의 개수를 먼저 세고, 그것을 지수로 하여 함수의 개수를 다시 세어 보세요.
:::

:::proof
$I = \{0, 1\}^n$이라 하면 $\mathrm{BF}_n = \{0, 1\}^I$이다. "예 (2)"는 [[boolean-algebra-examples|불 대수의 예]]의 (2)를, "순서 ($k$)"는 [[order-of-a-boolean-algebra|불 대수의 순서]]의 ($k$)를 가리킨다.

**(1)의 증명.** 불 대수라는 것은 예 (2)를 $B = \{0, 1\}$과 이 $I$에 쓴 것이다.

(i) 순서 (6)의 (iii)에 의해 $f \le g$인 것은 정확히 모든 점 $a$에서 $f(a) \le g(a)$일 때이고, 순서 (6)의 (ii)에 의해 $\{0, 1\}$의 순서는 수의 크기와 같다. $f(a) \le g(a)$가 성립하지 않는 것은 $f(a) = 1$이고 $g(a) = 0$일 때뿐이므로, 이 조건은 $f(a) = 1$인 모든 점 $a$에서 $g(a) = 1$이라는 것이다.

(ii) 점 $a$마다 $\{t(a) : t \in T\}$는 $\{0, 1\}$의 부분집합이므로 상한과 하한을 갖고, 상한이 $1$인 것은 정확히 $t(a) = 1$인 $t \in T$가 있을 때이며 하한이 $0$인 것은 정확히 $t(a) = 0$인 $t \in T$가 있을 때이다(순서 (6)의 (ii)). 따라서 하한이 $1$인 것은 정확히 모든 $t \in T$에서 $t(a) = 1$일 때이다. 순서 (6)의 (iii)에 의해 $T$의 상한과 하한이 있고 그 값은 점마다 이 상한과 하한이다. $T = \emptyset$이면 $t(a) = 1$인 $t \in T$가 없으므로 상한의 모든 값은 $0$이고, 하한의 모든 값은 $1$이다.

**(2)의 증명.** $\{0, 1\}$은 원소를 $2$개 갖는다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{0, 1\}$의 원소의 길이 $n$인 열은 $2^n$개이므로 $I$는 유한집합이고 $|I| = 2^n$이다. 같은 항목의 (3)을 한 번 더 쓰면 $|\mathrm{BF}_n| = 2^{|I|} = 2^{2^n}$이다. $n = 1, 2, 3$이면 $2^2 = 4$, $2^4 = 16$, $2^8 = 256$이다.

**(3)의 증명.** [[boolean-algebra-isomorphism|불 대수의 준동형과 동형]]의 (4)의 (i)에 의해 $S \subseteq I$에 $S$의 점에서 $1$, 그 밖의 점에서 $0$인 함수를 대응시키는 것은 $\mathscr{P}(I)$에서 $\mathrm{BF}_n$으로의 동형이고, 그 역은 $f$에 $f^{-1}(\{1\})$을 대응시키는 것이다. 동형의 역함수는 동형이므로(같은 항목의 (1)) 앞부분이 나온다. (i)은 이것이 전단사라는 것이다. (ii)는 이것이 두 연산과 여원을 지킨다는 것과 $\mathscr{P}(I)$의 연산이 합집합, 교집합, 여집합이라는 것이다(불 대수의 예의 (1)). (iii)은 (1)의 (i)을 부분집합의 정의로 읽은 것이다.

**(4)의 증명.** 앞의 말은 $x_i(a) = a_i$이고, 뒤의 말은 $x_i'(a) = (a_i)'$이 $a_i = 0$일 때 $1$, $a_i = 1$일 때 $0$이라는 것이다((1)과 여원의 표). $e$를 $i$번째 항이 $1$이고 나머지 항이 모두 $0$인 점이라 하자. $x_i(e) = 1$이고, $j \ne i$이면 $x_j(e) = 0$이므로 $x_i \ne x_j$이다. 또 $x_i(e) = 1$이므로 $x_i$는 상수함수 $0$이 아니고, 모든 항이 $0$인 점에서 $x_i$의 값이 $0$이므로 상수함수 $1$도 아니다.
:::

## 예시와 반례

:::example[스위치가 둘인 복도의 전등]
복도의 양쪽 끝에 스위치가 하나씩 있고, 어느 쪽을 움직여도 전등의 상태가 바뀌게 하려고 합니다. 둘 다 내려가 있을 때 꺼져 있게 하면 나머지가 정해집니다. $00$에서 하나를 올린 $10$과 $01$에서는 켜지고, 거기서 하나를 더 올린 $11$에서는 꺼집니다. 이 불 함수를 $f$라 하면 $f^{-1}(\{1\}) = \{01, 10\}$입니다.

식 $(x_1 \vee x_2) \wedge (x_1 \wedge x_2)'$이 이 함수를 나타내는지 네 점에서 계산해 봅시다.

| $a$ | $x_1 \vee x_2$ | $x_1 \wedge x_2$ | $(x_1 \wedge x_2)'$ | $(x_1 \vee x_2) \wedge (x_1 \wedge x_2)'$ |
|:---:|:---:|:---:|:---:|:---:|
| $00$ | $0$ | $0$ | $1$ | $0$ |
| $01$ | $1$ | $0$ | $1$ | $1$ |
| $10$ | $1$ | $0$ | $1$ | $1$ |
| $11$ | $1$ | $1$ | $0$ | $0$ |

마지막 칸이 $1$인 점이 $01$과 $10$뿐이므로 이 식은 $f$를 나타냅니다.
:::

:::example[1변수 불 함수 네 개]
점이 $0$과 $1$ 둘뿐이므로 값의 쌍 $(f(0), f(1))$이 함수를 정합니다.

| $f(0)$ | $f(1)$ | 함수 |
|:---:|:---:|:---:|
| $0$ | $0$ | $0$ |
| $0$ | $1$ | $x_1$ |
| $1$ | $0$ | $x_1'$ |
| $1$ | $1$ | $1$ |

순서는 $0 \le x_1 \le 1$, $0 \le x_1' \le 1$이고, $x_1$과 $x_1'$은 어느 쪽도 다른 쪽보다 작거나 같지 않습니다. 값이 $1$인 점들의 집합이 $\{1\}$과 $\{0\}$이기 때문입니다.
:::

:::counterexample[모양이 다른 두 식]
식을 세어서 함수를 세면 안 됩니다. $\mathrm{BF}_2$에서 $x_1 \vee x_2'$과 $(x_1' \wedge x_2)'$은 모양이 다르지만 둘 다 점 $01$에서만 $0$입니다. [[laws-of-boolean-algebra|드 모르간 법칙]]으로 $(x_1' \wedge x_2)' = (x_1')' \vee x_2' = x_1 \vee x_2'$이라고 계산해도 같은 결론입니다. 두 식은 같은 불 함수를 나타냅니다.

식은 $x_1$, $x_1 \wedge x_1$, $(x_1 \wedge x_1) \wedge x_1$처럼 얼마든지 길게 적을 수 있지만, 이것들은 모두 같은 함수입니다. 2변수 불 함수는 16개뿐입니다.
:::

## 확인 질문

:::check[2변수 불 함수 $f$ 가운데 $x_1 \le f$인 것은 몇 개일까요?]
4개입니다. (1)의 (i)에 의해 $x_1 \le f$인 것은 정확히 $x_1$의 값이 $1$인 점 $10$과 $11$에서 $f$의 값이 $1$일 때입니다. 남은 점 $00$과 $01$에서는 값을 마음대로 정할 수 있으므로 $2 \cdot 2 = 4$개입니다. 이 네 함수는 $x_1$, $x_1 \vee x_2$, $x_1 \vee x_2'$, $1$입니다.
:::

:::check[세 스위치가 똑같은 구실을 하는, 곧 세 값의 자리를 바꾸어도 값이 그대로인 3변수 불 함수는 몇 개일까요?]
$2^4 = 16$개입니다. 이런 함수의 값은 $1$이 몇 개 나오는지로만 정해집니다. 자리를 바꾸어 $001$, $010$, $100$을 서로 옮길 수 있고 $011$, $101$, $110$도 그렇기 때문입니다. $1$의 개수는 $0, 1, 2, 3$의 네 가지이고 가지마다 값을 $0$이나 $1$로 정하면 됩니다.
:::
