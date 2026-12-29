---
title: 이진 단어의 산술
title_en: Binary Arithmetic in Polynomial Time
aliases: [이진 표기, 이진수의 덧셈, 이진수의 곱셈, 긴 나눗셈, 법 거듭제곱, 반복 제곱, 단어의 번호, binary representation, long division, modular exponentiation]
kind: theorem
field: computer-science
msc: ["68Q15", "68W40"]
level: undergrad
proof: full
summary: 0 과 1 로 된 단어를 이진 표기로 읽을 때, 덧셈과 뺄셈과 곱셈, 몫과 나머지, 대소 비교, 목록의 합, 어떤 수로 나눈 나머지만 구하는 거듭제곱이 모두 다항 시간에 된다. 1 의 줄로 적은 수를 이진 표기로 바꾸는 것도 다항 시간에 되고, 거꾸로는 길이에 상한을 두면 된다. 0 과 1 로 된 단어 전체에 1 부터 번호를 붙이는 방법도 정한다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, basic-polynomial-time-functions, polynomial-time-list-operations, time-and-space-of-a-turing-machine, examples-of-finite-automata, formal-language, basic-primitive-recursive-functions, division-theorem, congruence-arithmetic, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: afp-cook-levin
    loc: "Arithmetic.thy:19 (Binary numbers), 333 (canrepr), 1075 (Incrementing), 1543 (Decrementing), 2138 (Addition), 3152 (Multiplication), 4366 (Powers), 5391 (Division by two)"
    checked: original
    note: "출처도 수마다 표기를 하나씩 정하고 0 을 빈 단어로 적는다. 출처의 표기는 가장 낮은 자리가 맨 앞에 오고, 이 항목은 가장 높은 자리가 맨 앞에 온다. 덧셈을 올림수로, 곱셈을 두 배와 덧셈의 되풀이로 하는 것이 같다. 출처는 기계를 만들고 이 항목은 재귀로 적는다. 출처의 거듭제곱은 지수를 하나로 정해 둔 것이고, (5)는 지수도 입력으로 받는 대신 나머지만 구한다."
  - ref: oliveira-meta-mathematics-of-complexity
    loc: "2.1 Complexity Theory, p.3"
    checked: original
    note: "수를 이진 표기로 적고 표기의 길이로 시간을 재는 약속이 같다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Complexity/PolyTime/Nat/Binary.lean:188 (binary_add), 194 (binary_mul), 208 (binary_sum), 246 (binary_lt), 252 (binary_le), 316 (binary_sub), 470 (binary_min_unary); Nat/BinaryDiv.lean:60 (binary_divMod); Nat/PowMod.lean:106 (binary_powMod); Nat.lean:193 (unary_to_binary)"
    checked: original
    note: "뒤의 세 파일도 PolyTime 폴더 아래의 파일이다. (2)의 네 가지 셈과 견주기, (3)의 두 함수, (4)의 목록의 합, (5)의 나머지만 구하는 거듭제곱에 해당한다. 거듭제곱을 지수의 이진 표기의 앞에서부터 읽으며 제곱하고 곱하는 것이 같고, 파일 머리의 설명은 나머지를 구하지 않으면 자릿수가 지수의 길이에 대하여 지수적으로 는다고 적는다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "The Class P, theory-of-computation-notes.tex:24738 (pitfall, 되풀이의 횟수와 입력의 길이), 24747 (pitfall, 1 의 줄로 적은 수); The Church--Turing Thesis, Encodings, and the Universal TM, 17121 (이진 표기를 1 의 줄로 바꾸는 연습문제)"
    checked: original
    note: "이진 표기로 받은 수만큼 되풀이하면 입력의 길이에 대하여 지수 시간이 든다는 것과, 1 의 줄로 적으면 입력이 길어져 다항 시간처럼 보인다는 것을 주의로 적는다. 이진 표기를 1 의 줄로 바꾸는 반례와 같은 발상이다. 연습문제는 두 표기를 서로 바꾸는 알고리즘을 묻고 시간은 묻지 않는다."
  - ref: barak-introduction-tcs
    loc: "lec_11_running_time.md:841–848 (#Ppolyuncomputable 의 증명)"
    checked: original
    note: "수 n 에 n 의 이진 표기에서 맨 앞의 1 을 뺀 단어를 대응시키는 함수를 쓰고, 이 함수가 전사라고 적는다. (7)의 word 와 같은 함수이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
다항 시간 함수, $\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이고, 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어는 [[formal-language|언어와 언어의 연산]]의 것이고, 단어 $x \in \{0, 1\}^*$를 이진 표기로 읽은 값 $\operatorname{val}(x)$는 [[examples-of-finite-automata|유한 오토마톤의 예]]의 (3)의 것이다. 곧 $\operatorname{val}(\varepsilon) = 0$이고 $c \in \{0, 1\}$에서 $\operatorname{val}(xc) = 2\operatorname{val}(x) + c$이다. $2^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]], $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]]의 것이다. $a$를 $b \ge 1$로 나눈 몫과 나머지는 [[division-theorem|나눗셈 정리]]의 것이다. 목록 $[\dots]_c$와 $\operatorname{list}_c$는 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 것이고, $E$는 입력 알파벳이다.

1. (이진 표기)
   - (i) 수 $n$마다, $\operatorname{val}(x) = n$이고 $0$으로 시작하지 않는 $x \in \{0, 1\}^*$가 정확히 하나 있다($\varepsilon$은 $0$으로 시작하지 않는다). 이것을 $n$의 **이진 표기**(binary representation) $\operatorname{bin}(n)$이라 한다. $\operatorname{bin}(0) = \varepsilon$이고, $n \ge 1$이면 $\operatorname{bin}(n)$은 $1$로 시작한다.
   - (ii) $x \in \{0, 1\}^*$의 앞에 이어진 $0$을 모두 지운 단어가 $\operatorname{bin}(\operatorname{val}(x))$이다. $x$에서 이것을 값으로 하는 함수는 $\mathsf{FP}$의 원소이고, 언어 $\{\operatorname{bin}(n) : n \ge 0\}$은 $\mathsf{P}$에 속한다.
   - (iii) $\operatorname{val}(xy) = \operatorname{val}(x) \cdot 2^{|y|} + \operatorname{val}(y)$이고 $\operatorname{val}(x) < 2^{|x|}$이다. $|\operatorname{bin}(n)| \le r$인 것은 정확히 $n < 2^r$일 때이다. 특히 $|\operatorname{bin}(n)| \le n$이고, $n \ge 1$이면 $2^{|\operatorname{bin}(n)| - 1} \le n$이다.
   - (iv) (길이를 정한 표기) $n < 2^r$이면 $\operatorname{val}(x) = n$이고 $|x| = r$인 $x \in \{0, 1\}^*$가 정확히 하나 있다. 이것을 $\operatorname{bin}_r(n)$으로 쓴다. $w \in E^*$, $x \in \{0, 1\}^*$에서, $\operatorname{val}(x) < 2^{|w|}$이면 $\operatorname{bin}_{|w|}(\operatorname{val}(x))$이고 아니면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다.
2. (네 가지 셈과 견주기) $x, y \in \{0, 1\}^*$이고 $a = \operatorname{val}(x)$, $b = \operatorname{val}(y)$라 하자. $\operatorname{bin}(a + b)$, $\operatorname{bin}(a \mathbin{\dot{-}} b)$, $\operatorname{bin}(ab)$는 $\mathsf{FP}$의 원소인 함수의 값이다. $b \ge 1$이면 $a$를 $b$로 나눈 몫의 이진 표기이고 $b = 0$이면 $\varepsilon$인 함수, $b \ge 1$이면 나머지의 이진 표기이고 $b = 0$이면 $\operatorname{bin}(a)$인 함수도 $\mathsf{FP}$의 원소이다. 관계 $a = b$, $a \le b$, $a < b$는 $\mathsf{P}$에 속한다. $x$, $y$가 $0$으로 시작해도 값은 $a$와 $b$만으로 정해지고, 결과는 $0$으로 시작하지 않는다.
3. ($1$의 줄과 이진 표기) $1^m$에서 값이 $\operatorname{bin}(m)$인 함수는 $\mathsf{FP}$의 원소이다. $x \in \{0, 1\}^*$, $w \in E^*$에서 값이 $1^{\min(\operatorname{val}(x), |w|)}$인 함수도 $\mathsf{FP}$의 원소이다.
4. (목록의 합) $c \notin \{0, 1\}$이고 $\{0, 1, c\}$가 입력 알파벳이라 하자. $y \in \{0, 1, c\}^*$이고 $\operatorname{list}_c(y) = [x_1, \dots, x_m]_c$일 때 값이 $\operatorname{bin}(\operatorname{val}(x_1) + \cdots + \operatorname{val}(x_m))$인 함수는 $\mathsf{FP}$의 원소이다. $m = 0$이면 값은 $\varepsilon$이다. 항은 $0$으로 시작해도 되고 $\varepsilon$이어도 된다.
5. (나머지만 구하는 거듭제곱) $x, y, z \in \{0, 1\}^*$에서, $\operatorname{val}(z) \ge 1$이면 $\operatorname{val}(x)^{\operatorname{val}(y)}$을 $\operatorname{val}(z)$로 나눈 나머지의 이진 표기이고 $\operatorname{val}(z) = 0$이면 $\varepsilon$인 함수는 $\mathsf{FP}$의 원소이다. 여기서 $0^0 = 1$이고, $\operatorname{val}(z) = 1$이면 값은 늘 $\varepsilon$이다.
6. ($2$를 모두 떼기) $x \in \{0, 1\}^*$이고 $\operatorname{val}(x) \ge 1$이면 $\operatorname{val}(x) = 2^k m$이고 $m$이 홀수인 수 $k$, $m$이 하나씩 있다. $x$에서 $1^k$, $\operatorname{bin}(m)$을 값으로 하는 두 함수는 $\mathsf{FP}$의 원소이다. $\operatorname{val}(x) = 0$이면 두 값을 $\varepsilon$으로 정한다. $\operatorname{val}(x 0^i) = 2^i \operatorname{val}(x)$이다.
7. (단어의 번호) $j \ge 1$일 때 $\operatorname{bin}(j)$에서 첫 글자 $1$을 지운 단어를 $\operatorname{word}(j)$로 쓴다. $\operatorname{word}$는 $\{j : j \ge 1\}$에서 $\{0, 1\}^*$로 가는 전단사이고, $u = \operatorname{word}(j)$인 것은 $j = \operatorname{val}(1u)$인 것과 같다. $2^{|\operatorname{word}(j)|} \le j < 2^{|\operatorname{word}(j)| + 1}$이다. $1^j$에서 $j \ge 1$이면 $\operatorname{word}(j)$, $j = 0$이면 $\varepsilon$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이다.
:::

:::english
Polynomial-time functions, $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions"; numbers and input alphabets are as in "time and space of a Turing machine". Words are as in "languages and operations on languages", and the value $\operatorname{val}(x)$ of a word $x \in \{0, 1\}^*$ read in binary is as in (3) of "examples of finite automata"; that is, $\operatorname{val}(\varepsilon) = 0$ and $\operatorname{val}(xc) = 2\operatorname{val}(x) + c$ for $c \in \{0, 1\}$. $2^k$ is as in "divisors of a prime power", $\mathbin{\dot{-}}$ as in "basic primitive recursive functions". Quotient and remainder of $a$ divided by $b \ge 1$ are as in the "division theorem". Lists $[\dots]_c$ and $\operatorname{list}_c$ are as in "polynomial-time operations on lists", and $E$ is an input alphabet.

1. (Binary representation)
   - (i) For every number $n$ there is exactly one $x \in \{0, 1\}^*$ with $\operatorname{val}(x) = n$ that does not begin with $0$ (the word $\varepsilon$ does not begin with $0$). It is called the **binary representation** $\operatorname{bin}(n)$ of $n$. We have $\operatorname{bin}(0) = \varepsilon$, and $\operatorname{bin}(n)$ begins with $1$ if $n \ge 1$.
   - (ii) Deleting all consecutive $0$s at the beginning of $x \in \{0, 1\}^*$ gives $\operatorname{bin}(\operatorname{val}(x))$. The function with this value at $x$ is in $\mathsf{FP}$, and the language $\{\operatorname{bin}(n) : n \ge 0\}$ is in $\mathsf{P}$.
   - (iii) $\operatorname{val}(xy) = \operatorname{val}(x) \cdot 2^{|y|} + \operatorname{val}(y)$ and $\operatorname{val}(x) < 2^{|x|}$. We have $|\operatorname{bin}(n)| \le r$ exactly when $n < 2^r$. In particular $|\operatorname{bin}(n)| \le n$, and $2^{|\operatorname{bin}(n)| - 1} \le n$ if $n \ge 1$.
   - (iv) (Representation of fixed length) If $n < 2^r$, there is exactly one $x \in \{0, 1\}^*$ with $\operatorname{val}(x) = n$ and $|x| = r$. We write $\operatorname{bin}_r(n)$ for it. The function with value $\operatorname{bin}_{|w|}(\operatorname{val}(x))$ at $w \in E^*$, $x \in \{0, 1\}^*$ if $\operatorname{val}(x) < 2^{|w|}$, and $\varepsilon$ otherwise, is in $\mathsf{FP}$.
2. (The four operations and comparison) Let $x, y \in \{0, 1\}^*$, $a = \operatorname{val}(x)$, $b = \operatorname{val}(y)$. Then $\operatorname{bin}(a + b)$, $\operatorname{bin}(a \mathbin{\dot{-}} b)$ and $\operatorname{bin}(ab)$ are the values of functions in $\mathsf{FP}$. The function giving the binary representation of the quotient of $a$ divided by $b$ if $b \ge 1$ and $\varepsilon$ if $b = 0$, and the function giving that of the remainder if $b \ge 1$ and $\operatorname{bin}(a)$ if $b = 0$, are in $\mathsf{FP}$. The relations $a = b$, $a \le b$, $a < b$ are in $\mathsf{P}$. Also when $x$, $y$ begin with $0$ the values depend only on $a$ and $b$, and the results do not begin with $0$.
3. (Rows of $1$s and binary representation) The function with value $\operatorname{bin}(m)$ at $1^m$ is in $\mathsf{FP}$. The function with value $1^{\min(\operatorname{val}(x), |w|)}$ at $x \in \{0, 1\}^*$, $w \in E^*$ is in $\mathsf{FP}$.
4. (Sum of a list) Let $c \notin \{0, 1\}$ and let $\{0, 1, c\}$ be an input alphabet. The function with value $\operatorname{bin}(\operatorname{val}(x_1) + \cdots + \operatorname{val}(x_m))$ at $y \in \{0, 1, c\}^*$ with $\operatorname{list}_c(y) = [x_1, \dots, x_m]_c$ is in $\mathsf{FP}$. For $m = 0$ the value is $\varepsilon$. Items may begin with $0$ and may be $\varepsilon$.
5. (Powers up to remainder) The function that at $x, y, z \in \{0, 1\}^*$ gives the binary representation of the remainder of $\operatorname{val}(x)^{\operatorname{val}(y)}$ divided by $\operatorname{val}(z)$ if $\operatorname{val}(z) \ge 1$, and $\varepsilon$ if $\operatorname{val}(z) = 0$, is in $\mathsf{FP}$. Here $0^0 = 1$, and for $\operatorname{val}(z) = 1$ the value is always $\varepsilon$.
6. (Removing all factors $2$) If $x \in \{0, 1\}^*$ and $\operatorname{val}(x) \ge 1$, there are unique numbers $k$, $m$ with $\operatorname{val}(x) = 2^k m$ and $m$ odd. The two functions with values $1^k$ and $\operatorname{bin}(m)$ at $x$ are in $\mathsf{FP}$. If $\operatorname{val}(x) = 0$, both values are $\varepsilon$ by definition. We have $\operatorname{val}(x 0^i) = 2^i \operatorname{val}(x)$.
7. (Numbering the words) For $j \ge 1$ we write $\operatorname{word}(j)$ for $\operatorname{bin}(j)$ with its first letter $1$ deleted. $\operatorname{word}$ is a bijection from $\{j : j \ge 1\}$ to $\{0, 1\}^*$, and $u = \operatorname{word}(j)$ is the same as $j = \operatorname{val}(1u)$. We have $2^{|\operatorname{word}(j)|} \le j < 2^{|\operatorname{word}(j)| + 1}$. The function with value $\operatorname{word}(j)$ at $1^j$ for $j \ge 1$ and $\varepsilon$ for $j = 0$ is in $\mathsf{FP}$.
:::

## 직관

세로로 덧셈을 하는 아이는 두 수가 얼마나 큰지 신경 쓰지 않습니다. 오른쪽 자리부터 숫자 두 개와 올림수 하나를 보고, 숫자 하나를 적고 새 올림수를 기억합니다. 하는 일은 자리의 개수만큼입니다. 백 자리 수 둘을 더하는 데에도 백 번쯤이면 됩니다. 수 자체는 우주의 원자 수보다 클 수 있지만, 우리가 다루는 것은 수가 아니라 표기입니다.

이 항목의 셈은 모두 학교에서 배운 방법입니다. 덧셈과 뺄셈은 올림과 빌림을 들고 오른쪽부터, 곱셈과 나눗셈은 왼쪽부터 한 자리씩 읽습니다. 이진 표기에서는 곱셈이 특히 간단합니다. 다음 자리를 읽을 때마다 지금까지의 답을 두 배 하고, 읽은 숫자가 $1$이면 곱하는 수를 한 번 더합니다. 나눗셈에서는 자리마다 "뺄 수 있는가"만 물으면 됩니다. 몫의 숫자가 $0$ 아니면 $1$이기 때문입니다.

거듭제곱은 다릅니다. $2^b$은 이진 표기로 적어도 $b + 1$글자이고 $b$는 $y$의 길이보다 훨씬 클 수 있으므로, 답을 적는 것부터 다항 시간을 넘습니다. 그러나 어떤 수로 나눈 나머지만 필요하다면 도중에도 나머지만 들고 있으면 됩니다. 제곱하고 나머지를 구하고, 제곱하고 나머지를 구합니다. 들고 있는 수가 늘 나누는 수보다 작아서, [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 가정이 성립합니다.

(7)은 $\{0, 1\}^*$의 단어를 $\varepsilon, 0, 1, 00, 01, 10, 11, 000, \dots$의 순서로 늘어놓고 $1$부터 번호를 붙인 것입니다. $j$를 이진 표기로 적고 맨 앞의 $1$을 지우면 $j$번째 단어가 나옵니다. $\operatorname{val}$로는 $1$과 $01$이 같은 수가 되어 단어를 가를 수 없는데, 앞에 $1$을 붙이면 갈라집니다.

## 증명

:::idea
덧셈과 뺄셈은 뒤에서부터 한 자리씩, 올림이나 빌림과 지금까지 적은 숫자를 함께 고치는 재귀이다. 곱셈, 나눗셈, 거듭제곱은 앞에서부터 한 글자씩 읽는 재귀이고, 도중의 수가 작다는 것에서 길이의 유계를 얻는다.
:::

:::hint
뺄셈을 끝까지 했을 때 빌림이 남는 것은 정확히 $a < b$일 때이다. 그래서 견주기를 따로 할 필요가 없다.
:::

:::hint
$\min(2 \min(v, l) + c, l) = \min(2v + c, l)$이다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO"를 붙여 인용한다. 거듭제곱의 계산은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1), (2)를, 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)을 쓴다. 합성과 경우 나누기와 논리 연산은 CL (1)–(4)에 의하며 다시 적지 않는다. 재귀의 식이 뜻한 값을 준다는 것은 재귀하는 단어의 길이에 대한 [[mathematical-induction|귀납법]]이고, 귀납에서 유지되는 식을 적는다.

**(1)** (iii)의 앞의 두 식은 $|y|$, $|x|$에 대한 귀납법이다. $\operatorname{val}(xyc) = 2(\operatorname{val}(x) 2^{|y|} + \operatorname{val}(y)) + c$이고, $\operatorname{val}(x) \le 2^{|x|} - 1$이면 $2\operatorname{val}(x) + c \le 2^{|x|+1} - 1$이다.

(i) $n$에 대한 귀납법이다. $x \ne \varepsilon$이고 $0$으로 시작하지 않으면 $x = 1x'$이고 (iii)에 의해 $\operatorname{val}(x) \ge 2^{|x'|} \ge 1$이므로, $n = 0$에서는 $\varepsilon$뿐이다. $n \ge 1$이면 $n = 2n' + c$이고 $c \in \{0, 1\}$인 $n'$, $c$가 하나씩 있고 $n' < n$이다. $\operatorname{val}(x) = n$인 $x$는 $x = x'c'$이고 $2\operatorname{val}(x') + c' = n$이므로 $c' = c$, $\operatorname{val}(x') = n'$이다. $x$가 $0$으로 시작하지 않으면 $x'$도 그러하므로 $x' = \operatorname{bin}(n')$이다. 거꾸로 $\operatorname{bin}(n')c$는 $n' \ge 1$이면 $1$로 시작하고, $n' = 0$이면 $c = n = 1$이므로 $1$이다.

(ii) (iii)에 의해 $\operatorname{val}(0x) = \operatorname{val}(x)$이므로 앞의 $0$을 지워도 값이 같다. 함수는 BF (3)의 (iv)이고, 언어는 이 함수의 값이 $x$와 같은 $x$ 전체이다.

(iii)의 나머지. $n \ge 1$이고 $l = |\operatorname{bin}(n)|$이면 $\operatorname{bin}(n) = 1x'$이므로 $2^{l-1} \le n < 2^l$이다. 따라서 $l \le r$이면 $n < 2^r$이고, $l > r$이면 $n \ge 2^r$이다. $n = 0$이면 둘 다 참이다. 귀납법으로 $n < 2^n$이므로 $|\operatorname{bin}(n)| \le n$이다.

(iv) $n < 2^r$이면 (iii)에 의해 $\operatorname{bin}(n)$ 앞에 $0$을 $r - |\operatorname{bin}(n)|$개 붙인 단어가 있고, (ii)에 의해 이것뿐이다. 함수는, $x' = \operatorname{bin}(\operatorname{val}(x))$라 할 때 $|x'| \le |w|$이면 $0$을 $|w| \mathbin{\dot{-}} |x'|$개 적고 $x'$을 붙인 것이고 아니면 $\varepsilon$이다. BF (1)의 (iii), (2)의 (iii), (4)의 (i)에 의해 $\mathsf{FP}$의 원소이다.

**(2)** *덧셈.* $x$의 오른쪽에서 $i$번째 숫자를 $x_{(i)}$라 하고 그런 글자가 없으면 $0$으로 둔다($i \ge 1$). $1^i$과 $x$에서 이것을 값으로 하는 함수는 $\operatorname{at}(\operatorname{rev}(x), 1^i)$에서 경우를 나눈 것이므로 BF (3)의 (ii)에 의해 $\mathsf{FP}$의 원소이다. $x$의 끝의 $\min(i, |x|)$글자로 된 단어의 값을 $a_i$라 하면 (1)의 (iii)에 의해 $a_0 = 0$, $a_i = x_{(i)} 2^{i-1} + a_{i-1}$이고 $i \ge |x|$이면 $a_i = a$이다. $y$에서 같은 방법으로 $b_i$를 정한다. $w \in \{1\}^*$에 대한 재귀로 두 단어 $s$(지금까지 적은 숫자)와 $e$(올림)를 함께 고친다. $s(\varepsilon) = \varepsilon$, $e(\varepsilon) = 0$이고, $i = |w| + 1$일 때 $x_{(i)} + y_{(i)} + e(w) = 2e' + d$, $d, e' \in \{0, 1\}$인 $d$, $e'$으로 $s(w1) = d\, s(w)$, $e(w1) = e'$으로 둔다. $d$와 $e'$은 글자 셋의 함수이고 유한 개의 입력 밖에서 $\varepsilon$으로 두면 CL (5)에 의해 $\mathsf{FP}$의 원소이다. 길이의 합은 $1$씩 늘어나므로 BR (4)의 (ii)와 BR (2)에 의해 $s, e \in \mathsf{FP}$이다. $i = |w|$일 때
$$
\begin{aligned}
&|s(w)| = i, \\
&e(w) 2^i + \operatorname{val}(s(w)) = a_i + b_i
\end{aligned}
$$
가 유지된다. $w1$에서 왼쪽은 $e' 2^{i+1} + d 2^i + \operatorname{val}(s(w))$이고 $2e' + d = x_{(i+1)} + y_{(i+1)} + e(w)$이기 때문이다. $w = 1^{\max(|x|, |y|)}$으로 두면(BF (2)의 (iii)) 단어 $e(w)s(w)$의 값이 $a + b$이고, (1)의 (ii)로 앞의 $0$을 지운다.

*뺄셈과 견주기.* 같은 재귀에서 $x_{(i)} - y_{(i)} - e(w) = d - 2e'$, $d, e' \in \{0, 1\}$로 바꾼다. 왼쪽은 $-2$ 이상 $1$ 이하이므로 이런 $d$, $e'$이 하나씩 있다. 이번에는 $\operatorname{val}(s(w)) - e(w) 2^i = a_i - b_i$가 유지된다. $w = 1^{\max(|x|, |y|)}$에서, $e(w) = 0$이면 $a - b = \operatorname{val}(s(w)) \ge 0$이고, $e(w) = 1$이면 $\operatorname{val}(s(w)) < 2^i$이므로 $a < b$이다. 따라서 $a < b$는 $e(w) = 1$과 같고, $\operatorname{bin}(a \mathbin{\dot{-}} b)$는 $e(w) = 1$이면 $\varepsilon$, 아니면 $\operatorname{bin}(\operatorname{val}(s(w)))$이다. $a \le b$는 $b < a$의 부정이고, $a = b$는 $a \le b$이고 $b \le a$인 것이다.

*곱셈.* $y$에 대한 재귀로 $f(x, \varepsilon) = \varepsilon$이고, $f(x, y0)$은 $f(x, y)0$의 앞의 $0$을 지운 단어, $f(x, y1)$은 $f(x, y)0$과 $x$에 덧셈을 한 단어로 둔다. $\operatorname{val}(f(x, yc)) = 2ab + ca = a \operatorname{val}(yc)$이므로 $f(x, y) = \operatorname{bin}(ab)$이다. $ab < 2^{|x| + |y|}$이므로 (1)의 (iii)에 의해 길이가 $|x| + |y|$ 이하이고 BR (1)에 의한다.

*몫과 나머지.* $x$에 대한 재귀로 $q$와 $\varrho$를 함께 정한다. $q(\varepsilon) = \varrho(\varepsilon) = \varepsilon$이고, $t$를 $\varrho(x)c$의 앞의 $0$을 지운 단어라 할 때, $b \ge 1$이고 $\operatorname{val}(t) \ge b$이면 $q(xc) = q(x)1$, $\varrho(xc) = \operatorname{bin}(\operatorname{val}(t) - b)$, 아니면 $q(xc) = q(x)0$, $\varrho(xc) = t$이다. $|q(x)| = |x|$이고 $\operatorname{val}(\varrho(x)) \le \operatorname{val}(x)$이므로 $|\varrho(x)| \le |x|$이다. BR (2)에 의해 둘 다 $\mathsf{FP}$의 원소이다. $b \ge 1$이면
$$
\begin{aligned}
&\operatorname{val}(x) = \operatorname{val}(q(x))\, b + \operatorname{val}(\varrho(x)), \\
&\operatorname{val}(\varrho(x)) < b
\end{aligned}
$$
가 유지된다. $\operatorname{val}(t) \le 2(b - 1) + 1 < 2b$이므로 $b$를 한 번 빼면 $b$보다 작아지기 때문이다. 나눗셈 정리의 하나뿐이라는 것에 의해 이것이 몫과 나머지이다. $q$는 앞의 $0$을 지운다. $b = 0$이면 $\operatorname{val}(q(x)) = 0$, $\varrho(x) = \operatorname{bin}(\operatorname{val}(x))$이고 약속한 값과 맞는다.

**(3)** 앞의 함수는 재귀 $f(\varepsilon) = \varepsilon$, $f(w1) = \operatorname{bin}(\operatorname{val}(f(w)) + 1)$로 정해지고, (1)의 (iii)에 의해 길이가 $|w|$ 이하이다. 뒤의 함수는 $x$에 대한 재귀 $f(\varepsilon, w) = \varepsilon$, $f(xc, w) = 1^{\min(2|f(x, w)| + c, |w|)}$로 정해지고 길이가 $|w|$ 이하이다. 재료는 BF (2)의 (i)과 (iii)이다. $l = |w|$, $v = \operatorname{val}(x)$일 때 $\min(2\min(v, l) + c, l) = \min(2v + c, l)$이다. $v \le l$이면 양변이 같은 식이고, $v > l$이면 $2l + c \ge l$, $2v + c \ge l$이므로 양변이 $l$이다.

**(4)** $w \in \{1\}^*$에 대한 재귀로 $S(\varepsilon, y) = \varepsilon$이고 $S(w1, y)$는 $S(w, y)$와 $\operatorname{item}_c(y, w1)$에 덧셈을 한 단어로 둔다. $\operatorname{val}(S(w, y))$는 $y$의 처음 $\min(|w|, m)$개의 항의 값의 합이다. 항마다 값이 $2^{|y|}$보다 작고 $m \le |y| < 2^{|y|}$이므로(LO (1)의 (ii)) 이 합은 $m = 0$이면 $0$, 아니면 $2^{2|y|}$보다 작다. 따라서 (1)의 (iii)에 의해 길이가 $2|y|$ 이하이고 BR (1)에 의해 $S \in \mathsf{FP}$이다. $w = 1^m$을 넣는다.

**(5)** $\operatorname{val}(z) = 0$이면 경우를 나누어 $\varepsilon$으로 둔다. $N = \operatorname{val}(z) \ge 1$이라 하고, $y$에 대한 재귀로 $f(x, \varepsilon, z)$를 $1$을 $N$으로 나눈 나머지의 이진 표기, $f(x, yc, z)$를 $\operatorname{val}(f(x, y, z))^2 \cdot \operatorname{val}(x)^c$을 $N$으로 나눈 나머지의 이진 표기로 둔다. $\operatorname{val}(x)^c$은 $c = 1$이면 $\operatorname{val}(x)$, $c = 0$이면 $1$이다. (재귀를 모든 $z$에서 정하려고 $\operatorname{val}(z) = 0$에서는 $f$의 값을 모두 $\varepsilon$으로 둔다.) (2)에 의해 재료는 $\mathsf{FP}$의 원소이고, 값이 $N$보다 작으므로 길이가 $|z|$ 이하여서 BR (1)에 의한다. $e = \operatorname{val}(y)$라 할 때 $\operatorname{val}(f(x, y, z)) \equiv \operatorname{val}(x)^e \pmod N$이 유지된다. $\operatorname{val}(x)^{2e + c} = (\operatorname{val}(x)^e)^2 \operatorname{val}(x)^c$이고 [[congruence-arithmetic|합동의 계산]]의 (2)를 쓰면 되기 때문이다. $0$ 이상이고 $N$보다 작으므로 나머지이다. $N = 1$이면 나머지는 $0$이다.

**(6)** $x$의 끝에 이어진 $0$의 개수를 $k$라 하면 $\operatorname{val}(x) \ge 1$일 때 $x = x'10^k$이고, (1)의 (iii)에 의해 $\operatorname{val}(x) = 2^k \operatorname{val}(x'1)$이며 $\operatorname{val}(x'1) = 2\operatorname{val}(x') + 1$은 홀수이다. 이런 $k$, $m$이 하나씩인 것은 소수의 거듭제곱과 그 약수의 (5)에 의한다. $x'1$은 BF (3)의 (iv)로 얻고 $1^k$은 $1^{|x| \mathbin{\dot{-}} |x'1|}$이다. 끝의 식은 (1)의 (iii)이다.

**(7)** (1)의 (i)에 의해 $j \ge 1$이면 $\operatorname{bin}(j) = 1u$인 $u$가 하나 있고, 거꾸로 $u \in \{0, 1\}^*$이면 $1u = \operatorname{bin}(\operatorname{val}(1u))$이고 $\operatorname{val}(1u) \ge 1$이다. 부등식은 $\operatorname{val}(1u) = 2^{|u|} + \operatorname{val}(u)$에서 나온다. 함수는 (3)과 BF (1)의 (ii)의 합성이고, $j = 0$이면 $\varepsilon$에서 첫 글자를 지운 $\varepsilon$이다.
:::

## 예시와 반례

:::example[13 을 5 로 나누기]
$x = 1101$, $y = 101$이라 합시다. 재귀는 $x$를 한 글자씩 읽으며 다음과 같이 갑니다. $t$는 뺄지 말지를 정하는 단어입니다.

| 읽은 글자 | $t$ | $q$ | $\varrho$ |
|---|---|---|---|
| $1$ | $1$ | $0$ | $1$ |
| $1$ | $11$ | $00$ | $11$ |
| $0$ | $110$ | $001$ | $1$ |
| $1$ | $11$ | $0010$ | $11$ |

셋째 줄에서 $6 \ge 5$이므로 $5$를 뺐습니다. 앞의 $0$을 지우면 몫은 $10$, 나머지는 $11$, 곧 $13 = 2 \cdot 5 + 3$입니다.
:::

:::example[3¹³ 을 7 로 나눈 나머지]
$\operatorname{bin}(13) = 1101$을 앞에서부터 읽습니다. $1$에서 시작해 글자마다 제곱하고, 글자가 $1$이면 $3$을 곱하고, $7$로 나눈 나머지를 남깁니다. $1$을 읽으면 $1 \cdot 3 = 3$, $1$을 읽으면 $9 \cdot 3 = 27$이므로 $6$, $0$을 읽으면 $36$이므로 $1$, $1$을 읽으면 $1 \cdot 3 = 3$입니다. 답은 $3$입니다. 도중에 다룬 수는 $36$을 넘지 않습니다.
:::

:::counterexample[거듭제곱을 통째로 적기]
$x = 10$, $y \in \{0, 1\}^*$에서 값이 $\operatorname{bin}(2^{\operatorname{val}(y)})$인 함수는 $\mathsf{FP}$의 원소가 아닙니다. $y = 1^n$이면 $\operatorname{val}(y) = 2^n - 1$이고 값의 길이는 $2^n$이라, [[polynomial-time-function|다항 시간 함수]]의 (1)에 어긋납니다. (5)와 다른 점은 나머지를 구하지 않는다는 것뿐입니다.
:::

:::counterexample[이진 표기를 1 의 줄로 바꾸기]
$x$에서 $1^{\operatorname{val}(x)}$을 값으로 하는 함수도 같은 까닭으로 $\mathsf{FP}$의 원소가 아닙니다. $x = 1^n$이면 값의 길이가 $2^n - 1$입니다. 그래서 (3)의 둘째 함수는 $|w|$에서 자릅니다. $\operatorname{val}(x) \le |w|$라는 것을 알면 자르지 않은 값과 같습니다.
:::

## 확인 질문

:::check[목록 [x₁, …, xₘ] 에서 고른 항들의 합이 val(t) 와 같은지를 묻는 관계는 P 에 속할까요? 고른 항은 길이 m 인 0/1 단어 s 로 줍니다.]
그렇습니다. [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (6)에서 "$s$의 $i$번째 글자가 $1$이다"를 조건으로 항을 고른 뒤, (4)로 합을 구해 (2)로 견주면 됩니다. $s$의 길이가 항의 개수와 같은지도 길이를 견주어 확인할 수 있습니다.
:::

:::check[0 과 01 과 1 의 번호, 곧 word(j) 가 이 단어인 j 는 각각 무엇일까요?]
앞에 $1$을 붙여 값을 읽으면 $\operatorname{val}(10) = 2$, $\operatorname{val}(101) = 5$, $\operatorname{val}(11) = 3$입니다. $\operatorname{val}(01) = \operatorname{val}(1)$이지만 번호는 다릅니다.
:::
