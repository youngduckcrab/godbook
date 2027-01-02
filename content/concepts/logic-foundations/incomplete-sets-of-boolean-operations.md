---
title: 완전하지 않은 연산의 집합
title_en: Incomplete Sets of Boolean Operations
aliases: [1을 지키는 불 함수, 0을 지키는 불 함수, 단조 불 함수, 자기쌍대 불 함수, 아핀 불 함수, monotone Boolean function, self-dual Boolean function, affine Boolean function]
kind: theorem
field: logic-foundations
msc: ["06E30", "03B05"]
level: undergrad
summary: 1을 지킨다, 0을 지킨다, 단조이다, 자기쌍대이다, 아핀이다의 다섯 성질은 변수가 모두 가지며 연산을 거듭 적용해도 사라지지 않는다. 그래서 연산이 모두 같은 성질을 가지면 그 집합은 완전하지 않다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, mathematical-induction, even-and-odd, adding-or-removing-an-element, boolean-algebra, laws-of-boolean-algebra, order-of-a-boolean-algebra, boolean-function, functionally-complete-set, nand-and-nor-are-complete]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "Circuits with other gate sets, lec_03_computation.md:1107–1108, #andorex, lec_03_computation.md:1152–1156, #xorex, lec_03_computation.md:1159–1163, #majnotex, lec_03_computation.md:1165–1168, #majnotextwo, lec_03_computation.md:1171–1173"
    checked: original
    note: "출처는 {AND, OR, 0, 1}로 만든 함수가 단조라는 것, {XOR, 0, 1}로 만든 함수가 아핀이라는 것, {MAJ, NOT}이 완전하지 않다는 것을 연습문제로 둔다. 마지막 것의 실마리로 (MAJ에 부정한 값들을 넣으면 값이 부정된다)와 f(0, …, 0) ≠ f(1, …, 1)을 든다. 이 항목은 이것들을 다섯 성질이 변수에서 시작해 연산으로 이어진다는 하나의 꼴로 묶고 증명한다. 반례 '저마다 불완전한 연산을 합치면'과 같은 발상인 {MAJ, NOT, 1}이 완전하다는 것도 출처의 연습문제이고(#majnotex), 확인 질문 '{MAJ, NOT} 에 ONE 을 더하면 완전할까요?'는 그 연습문제와 같은 물음이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathrm{BF}_n$, 점, 변수 $x_i$는 [[boolean-function|불 함수의 불 대수]]의 것이다. 연산의 집합 $\Omega$에서 변수에 $\Omega$의 연산을 거듭 적용해 얻는 함수 전체의 집합 $[\Omega]_n$, 모든 $n \ge 1$에서 $[\Omega]_n = \mathrm{BF}_n$이라는 뜻의 완전하다, $\mathrm{AND}$, $\mathrm{OR}$, $\mathrm{IMP}$, $\mathrm{NOT}$, $\mathrm{ZERO}$, $\mathrm{ONE}$은 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 것이고, $\mathrm{NAND}$와 $\mathrm{XOR}$, $\oplus$는 [[nand-and-nor-are-complete|NAND와 NOR은 혼자서 완전하다]]의 것이다. $\mathrm{MAJ} \in \mathrm{BF}_3$은 세 값 가운데 $1$이 둘 이상일 때만 $1$인 함수이다.

점 $a = (a_1, \dots, a_n)$과 $b = (b_1, \dots, b_n)$에 대하여 모든 $i$에서 $a_i \le b_i$이면 $a \le b$로 쓰고, $a' = (a_1', \dots, a_n')$으로, $a$의 $i$번째 항만 $a_i'$으로 바꾼 점을 $a^{(i)}$로 쓴다.

**다섯 성질.** $n \ge 1$이고 $g \in \mathrm{BF}_n$이라 하자.

- (ㄱ) $g$가 **$1$을 지킨다**: $g(1, \dots, 1) = 1$이다.
- (ㄴ) $g$가 **$0$을 지킨다**: $g(0, \dots, 0) = 0$이다.
- (ㄷ) $g$가 **단조**(monotone)이다: $a \le b$인 모든 점 $a$, $b$에서 $g(a) \le g(b)$이다.
- (ㄹ) $g$가 **자기쌍대**(self-dual)이다: 모든 점 $a$에서 $g(a') = g(a)'$이다.
- (ㅁ) $g$가 **아핀**(affine)이다: $T \subseteq \{1, \dots, n\}$과 $c \in \{0, 1\}$이 있어 모든 점 $a$에서, $a_i = 1$인 $i \in T$의 개수가 짝수이면 $g(a) = c$이고 홀수이면 $g(a) = c'$이다.

다음이 성립한다.

1. (뒤집어 보기) $g \in \mathrm{BF}_n$이 아핀인 것은 정확히 $1 \le i \le n$인 정수 $i$마다 다음 둘 가운데 하나가 성립할 때이다: 모든 점 $a$에서 $g(a^{(i)}) = g(a)$이거나, 모든 점 $a$에서 $g(a^{(i)}) = g(a)'$이다.
2. (이어진다) $\mathsf{P}$가 다섯 성질 가운데 하나라 하자.
   - (i) 모든 변수 $x_i \in \mathrm{BF}_n$은 $\mathsf{P}$를 갖는다.
   - (ii) $\omega \in \mathrm{BF}_r$와 $g_1, \dots, g_r \in \mathrm{BF}_n$이 모두 $\mathsf{P}$를 가지면 $\omega(g_1, \dots, g_r)$도 $\mathsf{P}$를 갖는다.
   - (iii) $\Omega$의 모든 원소가 $\mathsf{P}$를 가지면 모든 $n \ge 1$에서 $[\Omega]_n$의 모든 원소가 $\mathsf{P}$를 갖는다.
3. (완전하지 않다) $\mathrm{NAND}$는 다섯 성질 가운데 어느 것도 갖지 않는다. 따라서 다섯 성질 가운데 하나를 $\Omega$의 모든 원소가 함께 가지면 $\mathrm{NAND} \notin [\Omega]_2$이고 $\Omega$는 완전하지 않다.
4. (보기) 다음 집합은 모두 완전하지 않다.

   | 집합 | 모든 원소가 함께 갖는 성질 |
   |---|---|
   | $\{\mathrm{AND}, \mathrm{OR}, \mathrm{IMP}\}$ | (ㄱ) |
   | $\{\mathrm{XOR}, \mathrm{AND}\}$ | (ㄴ) |
   | $\{\mathrm{AND}, \mathrm{OR}, \mathrm{ZERO}, \mathrm{ONE}\}$ | (ㄷ) |
   | $\{\mathrm{MAJ}, \mathrm{NOT}\}$ | (ㄹ) |
   | $\{\mathrm{XOR}, \mathrm{NOT}, \mathrm{ZERO}, \mathrm{ONE}\}$ | (ㅁ) |
:::

:::english
$\mathrm{BF}_n$, points and the variables $x_i$ are as defined earlier. For a set $\Omega$ of operations, the set $[\Omega]_n$ of all functions obtained from the variables by repeatedly applying operations in $\Omega$, completeness (meaning that $[\Omega]_n = \mathrm{BF}_n$ for every $n \ge 1$), and $\mathrm{AND}$, $\mathrm{OR}$, $\mathrm{IMP}$, $\mathrm{NOT}$, $\mathrm{ZERO}$, $\mathrm{ONE}$, $\mathrm{NAND}$, $\mathrm{XOR}$, $\oplus$ are also as defined earlier. $\mathrm{MAJ} \in \mathrm{BF}_3$ is the function that is $1$ only when at least two of the three values are $1$.

For points $a = (a_1, \dots, a_n)$ and $b = (b_1, \dots, b_n)$ we write $a \le b$ if $a_i \le b_i$ for every $i$; we write $a' = (a_1', \dots, a_n')$, and $a^{(i)}$ for the point obtained from $a$ by changing only its $i$-th term to $a_i'$.

**Five properties.** Let $n \ge 1$ and $g \in \mathrm{BF}_n$.

- (ㄱ) $g$ **preserves $1$**: $g(1, \dots, 1) = 1$.
- (ㄴ) $g$ **preserves $0$**: $g(0, \dots, 0) = 0$.
- (ㄷ) $g$ is **monotone**: $g(a) \le g(b)$ for all points $a$, $b$ with $a \le b$.
- (ㄹ) $g$ is **self-dual**: $g(a') = g(a)'$ for every point $a$.
- (ㅁ) $g$ is **affine**: there are $T \subseteq \{1, \dots, n\}$ and $c \in \{0, 1\}$ such that at every point $a$, $g(a) = c$ if the number of $i \in T$ with $a_i = 1$ is even, and $g(a) = c'$ if it is odd.

The following hold.

1. (testing by flips) $g \in \mathrm{BF}_n$ is affine precisely when for every integer $i$ with $1 \le i \le n$ one of the following holds: $g(a^{(i)}) = g(a)$ at every point $a$, or $g(a^{(i)}) = g(a)'$ at every point $a$.
2. (inheritance) Let $\mathsf{P}$ be one of the five properties.
   - (i) Every variable $x_i \in \mathrm{BF}_n$ has $\mathsf{P}$.
   - (ii) If $\omega \in \mathrm{BF}_r$ and $g_1, \dots, g_r \in \mathrm{BF}_n$ all have $\mathsf{P}$, then so does $\omega(g_1, \dots, g_r)$.
   - (iii) If every element of $\Omega$ has $\mathsf{P}$, then for every $n \ge 1$ every element of $[\Omega]_n$ has $\mathsf{P}$.
3. (incompleteness) $\mathrm{NAND}$ has none of the five properties. Hence if all elements of $\Omega$ share one of the five properties, then $\mathrm{NAND} \notin [\Omega]_2$ and $\Omega$ is not complete.
4. (examples) None of the following sets is complete.

   | set | property shared by all elements |
   |---|---|
   | $\{\mathrm{AND}, \mathrm{OR}, \mathrm{IMP}\}$ | (ㄱ) |
   | $\{\mathrm{XOR}, \mathrm{AND}\}$ | (ㄴ) |
   | $\{\mathrm{AND}, \mathrm{OR}, \mathrm{ZERO}, \mathrm{ONE}\}$ | (ㄷ) |
   | $\{\mathrm{MAJ}, \mathrm{NOT}\}$ | (ㄹ) |
   | $\{\mathrm{XOR}, \mathrm{NOT}, \mathrm{ZERO}, \mathrm{ONE}\}$ | (ㅁ) |
:::

## 직관

만들 수 있다는 것은 만들어 보이면 됩니다. 만들 수 **없다**는 것은 어떻게 보일까요? 몇 번 해 보고 안 된다고 해서 끝이 아닙니다. 만들 수 있는 모든 것이 함께 갖는 성질을 찾고, 목표가 그 성질을 갖지 않는다는 것을 보이면 됩니다.

"그리고"와 "또는"만 들어 있는 상자를 봅시다. 입력을 모두 $1$로 두면 어느 부품이든 $1$을 내놓습니다. 그 $1$을 다음 부품에 넣어도 또 $1$입니다. 그러니 아무리 크게 이어도 입력이 모두 $1$일 때의 출력은 $1$입니다. 입력이 $1$일 때 $0$을 내놓아야 하는 "아니다"는 이 상자로 만들 수 없습니다.

나머지 네 성질도 같은 식으로 이어집니다. 단조라는 것은 스위치를 더 올렸을 때 켜져 있던 불이 꺼지는 일이 없다는 뜻입니다. 자기쌍대라는 것은 모든 입력을 뒤집으면 출력도 뒤집힌다는 뜻입니다. 아핀이라는 것은 $T$에 적힌 스위치는 어느 상황에서 움직여도 불의 상태를 바꾸고, 나머지 스위치는 어느 상황에서 움직여도 바꾸지 못한다는 뜻입니다. 식으로는 $c$와 $i \in T$인 $x_i$들을 모두 $\oplus$로 이은 것입니다.

하나의 성질을 모두가 **함께** 가져야 한다는 데 주의하세요. 부품마다 다른 까닭으로 부족하면 서로 메워 줄 수도 있습니다. 아래의 '저마다 불완전한 연산을 합치면'이 그런 보기입니다.

## 증명

:::idea
성질마다 "변수가 갖는다"와 "연산을 한 번 적용해도 남는다"를 확인하면 구조적 귀납의 꼴로 모든 만들 수 있는 함수에 퍼집니다. 아핀은 값의 식보다 스위치 하나를 뒤집었을 때의 변화로 보는 편이 쉽습니다.
:::

:::hint
점 $a$에서 $\omega(g_1, \dots, g_r)$의 값은 점 $b = (g_1(a), \dots, g_r(a))$에서의 $\omega$의 값입니다. $a$를 바꾸면 $b$가 어떻게 바뀌는지 성질마다 살펴보세요.
:::

:::hint
(1)에서 아핀임을 보일 때 $T$는 "뒤집으면 값이 늘 바뀌는" $i$ 전체로, $c$는 $g(0, \dots, 0)$으로 잡습니다.
:::

:::proof
정수의 홀짝은 [[even-and-odd|짝수와 홀수]]의 것이다. $2k + 1$과 $2k - 1 = 2(k - 1) + 1$은 홀수이고 $(2k + 1) + 1 = 2(k + 1)$과 $(2k + 1) - 1 = 2k$는 짝수이므로, 정수에 $1$을 더하거나 빼면 홀짝이 바뀐다. 점 $a$에서 $T \subseteq \{1, \dots, n\}$의 원소 $i$ 가운데 $a_i = 1$인 것의 개수를 $N_T(a)$로 쓴다.

**(1)의 증명.** $g$가 아핀이고 $T$, $c$가 정의의 것이라 하자. $i \notin T$이면 모든 점 $a$에서 $N_T(a^{(i)}) = N_T(a)$이므로 $g(a^{(i)}) = g(a)$이다. $i \in T$이면 $N_T(a^{(i)})$는 $N_T(a) + 1$이거나 $N_T(a) - 1$이어서 홀짝이 바뀌므로 $g(a^{(i)}) = g(a)'$이다.

거꾸로 $i$마다 둘 가운데 하나가 성립한다고 하자. 모든 점 $a$에서 $g(a^{(i)}) = g(a)'$인 $i$ 전체의 집합을 $T$, $c = g(0, \dots, 0)$이라 하자. $T$에 들지 않는 $i$에서는 모든 점 $a$에서 $g(a^{(i)}) = g(a)$이다. $0$과 $1$에서 여원의 여원은 자기 자신이므로([[laws-of-boolean-algebra|불 대수의 법칙]]의 (5)) $c'$의 여원은 $c$이다. 항 가운데 $1$인 것이 $k$개인 모든 점 $a$에서 "$N_T(a)$가 짝수이면 $g(a) = c$, 홀수이면 $g(a) = c'$"임을 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 $a = (0, \dots, 0)$이고 $N_T(a) = 0$은 짝수이며 $g(a) = c$이다. $k$에서 성립한다고 하고 $a$의 항 가운데 $1$이 $k + 1$개라 하자. $a_i = 1$인 $i$를 하나 잡고 $b = a^{(i)}$라 하면 $b$의 항 가운데 $1$은 $k$개이므로([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)) $b$에서 성립하고, $a = b^{(i)}$이다. $i \notin T$이면 $N_T(a) = N_T(b)$이고 $g(a) = g(b)$이므로 $a$에서도 성립한다. $i \in T$이면 $N_T(a) = N_T(b) + 1$은 $N_T(b)$와 홀짝이 다르고 $g(a) = g(b)'$이므로 $a$에서도 성립한다.

**(2)의 (i)의 증명.** $x_i(1, \dots, 1) = 1$이고 $x_i(0, \dots, 0) = 0$이다. $a \le b$이면 $x_i(a) = a_i \le b_i = x_i(b)$이다. $x_i(a') = a_i' = x_i(a)'$이다. $T = \{i\}$, $c = 0$으로 두면 $x_i$는 아핀이다.

**(2)의 (ii)의 증명.** $h = \omega(g_1, \dots, g_r)$라 하고, 점 $a \in \{0, 1\}^n$에 대하여 $G(a) = (g_1(a), \dots, g_r(a)) \in \{0, 1\}^r$라 하자. $h(a) = \omega(G(a))$이다. $\omega$와 $g_1, \dots, g_r$가 모두 그 성질을 갖는다고 하자.

- (ㄱ) $G(1, \dots, 1) = (1, \dots, 1)$이므로 $h(1, \dots, 1) = \omega(1, \dots, 1) = 1$이다.
- (ㄴ) $G(0, \dots, 0) = (0, \dots, 0)$이므로 $h(0, \dots, 0) = \omega(0, \dots, 0) = 0$이다.
- (ㄷ) $a \le b$이면 모든 $j$에서 $g_j(a) \le g_j(b)$이므로 $G(a) \le G(b)$이고, $h(a) = \omega(G(a)) \le \omega(G(b)) = h(b)$이다.
- (ㄹ) 모든 $j$에서 $g_j(a') = g_j(a)'$이므로 $G(a') = G(a)'$이고, $h(a') = \omega(G(a)') = \omega(G(a))' = h(a)'$이다.
- (ㅁ) $1 \le i \le n$인 $i$를 정하자. (1)에 의해 $j$마다 모든 점 $a$에서 $g_j(a^{(i)}) = g_j(a)'$이거나 모든 점 $a$에서 $g_j(a^{(i)}) = g_j(a)$이다. 앞의 경우인 $j$ 전체의 집합을 $J$라 하자. $G(a^{(i)})$는 $G(a)$에서 $J$에 드는 자리만 뒤집은 점이다. $J$의 자리를 번호가 작은 것부터 하나씩 뒤집는다. (1)을 $\omega$에 쓰면, 자리 $j$를 뒤집을 때 $\omega$의 값이 바뀌는지는 그때의 점에 달려 있지 않고 $j$로 정해진다. 그러므로 $J$의 원소 가운데 뒤집을 때 $\omega$의 값이 바뀌는 것의 개수를 $K$라 하면, $K$가 짝수일 때는 모든 점 $a$에서 $h(a^{(i)}) = h(a)$이고 홀수일 때는 모든 점 $a$에서 $h(a^{(i)}) = h(a)'$이다. $J$와 $K$는 $a$와 관계없이 정해지므로, (1)에 의해 $h$는 아핀이다.

**(2)의 (iii)의 증명.** $\mathrm{BF}_n$의 원소 가운데 $\mathsf{P}$를 갖는 것 전체의 집합을 $C$라 하자. (i)에 의해 $C$는 변수를 원소로 갖고, (ii)에 의해 $\omega \in \Omega \cap \mathrm{BF}_r$와 $g_1, \dots, g_r \in C$에서 $\omega(g_1, \dots, g_r) \in C$이다. 따라서 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (1)의 (ii)에 의해 $[\Omega]_n \subseteq C$이다.

**(3)의 증명.** $\mathrm{NAND}$의 값은 $00$, $01$, $10$에서 $1$이고 $11$에서 $0$이다.

- $\mathrm{NAND}(1, 1) = 0$이므로 $1$을 지키지 않고, $\mathrm{NAND}(0, 0) = 1$이므로 $0$을 지키지 않는다.
- $(0, 0) \le (1, 1)$이지만 $\mathrm{NAND}(0, 0) = 1$은 $\mathrm{NAND}(1, 1) = 0$보다 작거나 같지 않으므로 단조가 아니다.
- $(0, 1)' = (1, 0)$이지만 $\mathrm{NAND}(1, 0) = 1$은 $\mathrm{NAND}(0, 1)' = 0$과 다르므로 자기쌍대가 아니다.
- 첫째 자리를 뒤집어 $00$에서 $10$으로 가면 값이 $1$ 그대로이고, $01$에서 $11$로 가면 값이 $1$에서 $0$으로 바뀐다. (1)에 의해 아핀이 아니다.

$\Omega$의 모든 원소가 성질 $\mathsf{P}$를 가지면 (2)의 (iii)에 의해 $[\Omega]_2$의 원소는 모두 $\mathsf{P}$를 가지므로 $\mathrm{NAND} \notin [\Omega]_2$이다. $\mathrm{NAND} \in \mathrm{BF}_2$이므로 $[\Omega]_2 \ne \mathrm{BF}_2$이고 $\Omega$는 완전하지 않다.

**(4)의 증명.** 표의 성질을 확인하고 (3)을 쓴다.

- (ㄱ) $\mathrm{AND}(1, 1) = 1$, $\mathrm{OR}(1, 1) = 1$, $\mathrm{IMP}(1, 1) = 1' \vee 1 = 1$이다.
- (ㄴ) $\mathrm{XOR}(0, 0) = 0$, $\mathrm{AND}(0, 0) = 0$이다.
- (ㄷ) $a \le b$이면 $a_1 \wedge a_2 \le b_1 \wedge b_2$이고 $a_1 \vee a_2 \le b_1 \vee b_2$이다([[order-of-a-boolean-algebra|불 대수의 순서]]의 (4)의 (ii)). 상수함수는 값이 늘 같으므로 단조이다.
- (ㄹ) 세 값 가운데 $1$이 $k$개이면 모두 뒤집은 세 값 가운데 $1$은 $3 - k$개이다. $k \ge 2$인 것은 정확히 $3 - k \le 1$일 때이므로 $\mathrm{MAJ}(a') = \mathrm{MAJ}(a)'$이다. $a$가 $\mathrm{NOT}$의 정의역의 점이면 $\mathrm{NOT}(a') = (a')' = \mathrm{NOT}(a)'$이다.
- (ㅁ) $\mathrm{XOR}$은 두 값이 다를 때, 곧 $1$의 개수가 홀수일 때 $1$이므로 $T = \{1, 2\}$, $c = 0$이다. $\mathrm{NOT}$은 $T = \{1\}$, $c = 1$이고, $\mathrm{ZERO}$와 $\mathrm{ONE}$은 $T = \emptyset$이고 $c$가 차례로 $0$, $1$이다.
:::

## 예시와 반례

:::example[그리고와 또는으로 만드는 2변수 함수]
$[\{\mathrm{AND}, \mathrm{OR}\}]_2 = \{x_1,\ x_2,\ x_1 \wedge x_2,\ x_1 \vee x_2\}$입니다. 오른쪽의 네 함수는 모두 만들 수 있습니다. 더 나오지 않는 것은 이렇게 봅니다. 만든 함수는 $1$도 $0$도 지키고((ㄱ), (ㄴ)) 값 $g(0, 0) = 0$과 $g(1, 1) = 1$이 정해집니다. 남은 $g(0, 1)$과 $g(1, 0)$의 값은 네 가지뿐이고, 차례로 $0, 0$이면 $x_1 \wedge x_2$, $0, 1$이면 $x_1$, $1, 0$이면 $x_2$, $1, 1$이면 $x_1 \vee x_2$입니다.
:::

:::example[배타적 논리합과 아니다로 만드는 2변수 함수]
$\{\mathrm{XOR}, \mathrm{NOT}\}$으로 만든 2변수 함수는 아핀입니다. $T \subseteq \{1, 2\}$는 4가지, $c$는 2가지이므로 아핀인 2변수 함수는 많아야 $8$개입니다. 실제로
$$
0,\ x_1,\ x_2,\ x_1 \oplus x_2
$$
와 그 여원까지 서로 다른 $8$개를 모두 만들 수 있습니다. $0 = x_1 \oplus x_1$이고 나머지는 바로 나옵니다. 그래서 $[\{\mathrm{XOR}, \mathrm{NOT}\}]_2$의 원소는 $16$개 가운데 정확히 $8$개입니다. 이 여덟 함수는 값이 $1$인 점이 $0$개, $2$개, $4$개 가운데 하나이므로, 값이 $1$인 점이 하나뿐인 $x_1 \wedge x_2$는 들어 있지 않습니다.
:::

:::counterexample[저마다 불완전한 연산을 합치면]
$\{\mathrm{XOR}\}$, $\{\mathrm{AND}\}$, $\{\mathrm{ONE}\}$은 (4)의 표에 나온 집합의 부분집합이므로 어느 것도 완전하지 않습니다. 셋을 모은 $\{\mathrm{XOR}, \mathrm{AND}, \mathrm{ONE}\}$은 완전합니다. $x_1 \oplus 1 = x_1'$이므로 $\mathrm{XOR}(x_1, \mathrm{ONE}(x_1))$이 $\mathrm{NOT}$이고, $\mathrm{AND}$와 $\mathrm{NOT}$이 있으면 충분하기 때문입니다([[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (5)).

(3)은 모든 원소가 **같은** 성질을 가질 때의 말입니다. $\mathrm{ONE}$은 $0$을 지키지 않고, $\mathrm{XOR}$은 $1$을 지키지 않고 단조도 자기쌍대도 아니며($\mathrm{XOR}(1, 0) = 1$은 $\mathrm{XOR}(0, 1)' = 0$이 아닙니다), $\mathrm{AND}$는 아핀이 아닙니다. 셋이 함께 갖는 성질은 다섯 가운데 하나도 없습니다.
:::

## 확인 질문

:::check[{MAJ, NOT} 에 ONE 을 더하면 완전할까요?]
완전합니다. $\mathrm{MAJ}(x_1, x_2, \mathrm{ONE}(x_1))$은 셋째 값이 늘 $1$이므로 $x_1$, $x_2$ 가운데 하나만 $1$이어도 $1$입니다. 곧 $x_1 \vee x_2$입니다. $\mathrm{NOT}$과 함께 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (5)를 쓰면 됩니다. $\mathrm{ONE}$은 자기쌍대가 아니어서 막고 있던 성질이 깨졌습니다.
:::

:::check[{IMP, XOR} 은 완전할까요?]
완전합니다. $\mathrm{XOR}(x_1, x_1) = 0$이므로 $\mathrm{ZERO}$를 만들 수 있고, $\{\mathrm{IMP}, \mathrm{ZERO}\}$는 완전합니다([[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (4)와 (3)). 두 연산이 함께 갖는 성질이 없는 것도 확인할 수 있습니다. $\mathrm{XOR}$의 성질은 (ㄴ)과 (ㅁ)뿐인데 $\mathrm{IMP}(0, 0) = 1$이므로 $\mathrm{IMP}$는 (ㄴ)을 갖지 않습니다. 또 첫째 값을 뒤집으면 $00$에서 $10$으로 갈 때는 값이 $1$에서 $0$으로 바뀌고 $01$에서 $11$로 갈 때는 $1$ 그대로이므로 (1)에 의해 아핀도 아닙니다.
:::
