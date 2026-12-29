---
title: 단어를 다루는 다항 시간 함수
title_en: Basic Polynomial-Time Functions on Words
aliases: [단어의 앞부분 떼기, 단항으로 적은 수의 계산, 글자마다 바꾸기, 블록 부호, 정규언어는 P, take and drop, unary arithmetic, block code, regular languages are in P]
kind: proposition
field: computer-science
msc: ["68Q15"]
level: undergrad
proof: full
summary: 단어의 첫 글자와 마지막 글자를 떼고, 몇 번째 글자를 읽거나 고치고, 글자마다 정해진 단어로 바꾸는 함수, 1 의 줄로 적은 수의 덧셈과 곱셈과 나눗셈과 다항식, 길이와 앞부분의 견주기가 모두 다항 시간에 된다. 글자를 같은 길이의 단어로 바꾸는 부호는 언어가 P 에 속하는지를 바꾸지 않는다. 정규언어는 모두 P 에 속하고, 정규언어가 아닌 P 의 언어도 있다.
requires: [polynomial-time-function, closure-of-polynomial-time-functions, bounded-recursion-on-notation, time-and-space-of-a-turing-machine, formal-language, string-of-symbols, reversal-and-homomorphisms-of-regular-languages, deterministic-finite-automaton, languages-that-are-not-regular, basic-primitive-recursive-functions, division-and-primes-are-primitive-recursive, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: oliveira-meta-mathematics-of-complexity
    loc: "2.1 Complexity Theory, p.3"
    checked: original
    note: "출처가 드는 기본 함수는 0, 다음 수, ⌊x/2⌋, 2x, 사영, 2^{|x||y|}, 대소 비교, 경우 나누기이다. 이진 표기로 보면 ⌊x/2⌋와 2x 는 (1)의 마지막 글자 지우기와 글자 붙이기, 2^{|x||y|}은 길이의 곱을 적는 (2)의 (ii)에 해당한다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Machines/Turing/MultiTape/Combinators/TakeDropUnary.lean, Reverse.lean; Complexity/Computability/Machines/Turing/MultiTape/Complexity/PolyTime/Nat.lean:84 (unary_add), 91 (unary_sub), 97 (unary_mul), 111 (unary_min), 117 (unary_max), 127 (unary_le), 175 (unary_pow), 183 (unary_eval)"
    checked: original
    note: "출처는 1 의 줄로 적은 수만큼 앞에서 떼거나 버리는 기계와 뒤집는 기계를 직접 만든다. 이 항목은 재귀로 얻는다. Nat.lean 의 정리들은 1 의 줄로 적은 수의 덧셈, 뺄셈, 곱셈, 작은 것과 큰 것, 견주기, 거듭제곱, 다항식의 값이 다항 시간에 계산된다는 것으로, (2)의 (i)–(iv)와 (4)의 (i)에 해당한다."
  - ref: afp-cook-levin
    loc: "Symbol_Ops.thy:267 (The length of the input), 789 (Stripping trailing symbols), 1067 (Writing arbitrary length sequences of the same symbol); Two_Four_Symbols.thy:22 (Encoding and decoding), 385 (Turing machines for encoding and decoding); Oblivious_Polynomial.thy:1156 (Polynomials of higher degree)"
    checked: original
    note: "출처는 이런 일을 하는 기계를 직접 만든다. 길이를 재는 일과 끝에 이어진 같은 글자를 지우는 일이 (2)의 (i), (3)의 (iv)에 가깝다. Two_Four_Symbols.thy 는 네 글자를 두 비트씩으로 옮기고 되돌리며, 이것은 (5)에서 블록의 길이가 2 인 경우이다. Oblivious_Polynomial.thy 는 정해 둔 차수의 다항식만큼 긴 같은 글자의 줄을 적는 기계를 만들며, (2)의 (iv)와 같은 발상이다."
  - ref: barak-introduction-tcs
    loc: "lec_05_infinite.md:636, #reglintimethm (Matching regular expressions in linear time)"
    checked: original
    note: "정규표현식 하나를 정하면 단어가 그것에 맞는지 선형 시간에 판정된다는 정리이다. (6)은 같은 언어들이 P 에 속한다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
다항 시간 함수, $\mathsf{FP}$, $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이고, 입력 알파벳과 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. 단어, 길이 $|x|$, 글자 $a$가 나오는 횟수 $|x|_a$, $u^n$, 끝부분은 [[formal-language|언어와 언어의 연산]], 앞부분은 [[string-of-symbols|기호열]], $\operatorname{rev}$와 단어의 준동형은 [[reversal-and-homomorphisms-of-regular-languages|뒤집기와 준동형]]의 것이다. $\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]], $\operatorname{quo}$, $\operatorname{rem}$은 [[division-and-primes-are-primitive-recursive|나눗셈과 소수는 원시 재귀]]의 것이다. $A$, $B$, $E$는 입력 알파벳이다. 수 $m$을 단어 $1^m$으로 적는다.

$x \in A^*$, $y \in B^*$, $z \in E^*$일 때, 아래의 값을 갖는 함수는 $\mathsf{FP}$의 원소이고 아래의 관계는 $\mathsf{P}$에 속한다.

1. (끝 글자, 글자마다 바꾸기)
   - (i) $x$의 첫 글자와 마지막 글자. $x = \varepsilon$이면 둘 다 $\varepsilon$으로 정한다.
   - (ii) $x$에서 첫 글자를 지운 단어와 마지막 글자를 지운 단어. $x = \varepsilon$이면 둘 다 $\varepsilon$으로 정한다.
   - (iii) 준동형 $h : A^* \to B^*$의 값 $h(x)$.
   - (iv) $a \in A$일 때 $1^{|x|_a}$. 관계 "$a$가 $x$에 나온다".
2. (길이의 계산)
   - (i) $1^{|x|}$과 $1^{|x| + |y|}$.
   - (ii) $1^{|x||y|}$.
   - (iii) $1^{|x| \mathbin{\dot{-}} |y|}$, $1^{\min(|x|, |y|)}$, $1^{\max(|x|, |y|)}$.
   - (iv) 수 $C, d \ge 0$을 정했을 때 $1^{C|x|^d + C}$. 더 일반으로, 입력 $(x_1, \dots, x_r)$의 길이 $n$에 대한 $1^{C n^d + C}$.
   - (v) $1^{\operatorname{quo}(|y|, |x|)}$과 $1^{\operatorname{rem}(|y|, |x|)}$. 곧 $y \ne \varepsilon$이면 $|x|$를 $|y|$로 나눈 몫과 나머지이고, $y = \varepsilon$이면 $\varepsilon$과 $1^{|x|}$이다.
   - (vi) $1^{\min(|x|^{|y|}, |z|)}$. 여기서 $0^0 = 1$이다.
3. (자리) $x = a_1 \cdots a_n$이라 하자.
   - (i) $x$의 처음 $\min(|x|, |y|)$글자 $\operatorname{take}(x, y)$와 나머지 $\operatorname{drop}(x, y)$. 곧 $x = \operatorname{take}(x, y) \operatorname{drop}(x, y)$이다.
   - (ii) $1 \le |y| \le n$이면 $a_{|y|}$이고 아니면 $\varepsilon$인 $\operatorname{at}(x, y)$.
   - (iii) $1 \le |y| \le n$이면 $x$의 $|y|$번째 글자를 단어 $z$로 바꾼 $a_1 \cdots a_{|y|-1}\, z\, a_{|y|+1} \cdots a_n$이고 아니면 $x$인 $\operatorname{put}(x, y, z)$. 공역은 $(A \cup E)^*$이다.
   - (iv) $c \in A$일 때, $x$의 끝에 이어진 $c$를 모두 지운 단어와 $x$의 앞에 이어진 $c$를 모두 지운 단어. 또 $x$의 끝에 $c$를 $|y| \mathbin{\dot{-}} |x|$개 붙인 단어.
4. (견주기)
   - (i) $|x| = |y|$, $|x| \le |y|$, $|x| < |y|$.
   - (ii) $x$가 $y$의 앞부분이다. $x$가 $y$의 끝부분이다.
5. (블록 부호) $m \ge 1$이고 $\varphi$가 $A$에서 $B$ 위의 길이 $m$인 단어 전체의 집합으로 가는 단사라 하자. 같은 글자 $\varphi$로, 이것을 늘린 준동형 $\varphi : A^* \to B^*$도 쓴다.
   - (i) $\varphi : A^* \to B^*$는 단사이고 $|\varphi(x)| = m|x|$이다.
   - (ii) $y = \varphi(x)$이면 $x$이고 이런 $x$가 없으면 $\varepsilon$인 함수 $\operatorname{unblock}_\varphi : B^* \to A^*$는 $\mathsf{FP}$의 원소이고, $\varphi(A^*)$는 $\mathsf{P}$에 속한다.
   - (iii) $L \subseteq A^*$가 $\mathsf{P}$에 속하는 것은 정확히 $\varphi(L) = \{\varphi(x) : x \in L\}$이 $\mathsf{P}$에 속할 때이다.
6. (정규언어) $A$ 위의 [[deterministic-finite-automaton|정규언어]]는 모두 $\mathsf{P}$에 속한다.
7. (정규언어가 아닌 예) $a, b \in A$이고 $a \ne b$라 하자. 언어 $\{a^m b^m : m \ge 0\}$, $\{x \in A^* : |x|_a = |x|_b\}$, 회문 전체의 언어 $\{x \in A^* : \operatorname{rev}(x) = x\}$는 $\mathsf{P}$에 속하고 정규언어가 아니다.
:::

:::english
Polynomial-time functions, $\mathsf{FP}$ and $\mathsf{P}$ are as in "polynomial-time functions"; input alphabets and numbers are as in "time and space of a Turing machine". Words, the length $|x|$, the number $|x|_a$ of occurrences of a letter $a$, $u^n$ and suffixes are as in "languages and operations on languages", prefixes as in "strings of symbols", $\operatorname{rev}$ and homomorphisms of words as in "reversal and homomorphisms". $\mathbin{\dot{-}}$ is as in "basic primitive recursive functions", $\operatorname{quo}$ and $\operatorname{rem}$ as in "division and primes are primitive recursive". $A$, $B$, $E$ are input alphabets. A number $m$ is written as the word $1^m$.

For $x \in A^*$, $y \in B^*$, $z \in E^*$, the functions with the values below are in $\mathsf{FP}$ and the relations below are in $\mathsf{P}$.

1. (End letters, replacing letter by letter)
   - (i) The first letter and the last letter of $x$. For $x = \varepsilon$ both are $\varepsilon$ by definition.
   - (ii) $x$ with its first letter deleted, and $x$ with its last letter deleted. For $x = \varepsilon$ both are $\varepsilon$ by definition.
   - (iii) The value $h(x)$ of a homomorphism $h : A^* \to B^*$.
   - (iv) $1^{|x|_a}$ for $a \in A$. The relation "$a$ occurs in $x$".
2. (Computing with lengths)
   - (i) $1^{|x|}$ and $1^{|x| + |y|}$.
   - (ii) $1^{|x||y|}$.
   - (iii) $1^{|x| \mathbin{\dot{-}} |y|}$, $1^{\min(|x|, |y|)}$, $1^{\max(|x|, |y|)}$.
   - (iv) $1^{C|x|^d + C}$ for fixed numbers $C, d \ge 0$. More generally, $1^{C n^d + C}$ for the length $n$ of an input $(x_1, \dots, x_r)$.
   - (v) $1^{\operatorname{quo}(|y|, |x|)}$ and $1^{\operatorname{rem}(|y|, |x|)}$. That is, quotient and remainder of $|x|$ divided by $|y|$ if $y \ne \varepsilon$, and $\varepsilon$ and $1^{|x|}$ if $y = \varepsilon$.
   - (vi) $1^{\min(|x|^{|y|}, |z|)}$, where $0^0 = 1$.
3. (Positions) Let $x = a_1 \cdots a_n$.
   - (i) The first $\min(|x|, |y|)$ letters $\operatorname{take}(x, y)$ of $x$ and the rest $\operatorname{drop}(x, y)$. That is, $x = \operatorname{take}(x, y) \operatorname{drop}(x, y)$.
   - (ii) $\operatorname{at}(x, y)$, which is $a_{|y|}$ if $1 \le |y| \le n$ and $\varepsilon$ otherwise.
   - (iii) $\operatorname{put}(x, y, z)$, which is $a_1 \cdots a_{|y|-1}\, z\, a_{|y|+1} \cdots a_n$, that is, $x$ with its $|y|$-th letter replaced by the word $z$, if $1 \le |y| \le n$, and $x$ otherwise. The codomain is $(A \cup E)^*$.
   - (iv) For $c \in A$, $x$ with all consecutive letters $c$ at its end deleted, and $x$ with all consecutive letters $c$ at its beginning deleted. Also $x$ followed by $|y| \mathbin{\dot{-}} |x|$ letters $c$.
4. (Comparing)
   - (i) $|x| = |y|$, $|x| \le |y|$, $|x| < |y|$.
   - (ii) $x$ is a prefix of $y$. $x$ is a suffix of $y$.
5. (Block codes) Let $m \ge 1$ and let $\varphi$ be an injection from $A$ into the set of all words of length $m$ over $B$. We use the same letter $\varphi$ for the homomorphism $\varphi : A^* \to B^*$ extending it.
   - (i) $\varphi : A^* \to B^*$ is injective and $|\varphi(x)| = m|x|$.
   - (ii) The function $\operatorname{unblock}_\varphi : B^* \to A^*$ with value $x$ if $y = \varphi(x)$ and $\varepsilon$ if there is no such $x$ is in $\mathsf{FP}$, and $\varphi(A^*)$ is in $\mathsf{P}$.
   - (iii) $L \subseteq A^*$ is in $\mathsf{P}$ exactly when $\varphi(L) = \{\varphi(x) : x \in L\}$ is in $\mathsf{P}$.
6. (Regular languages) All regular languages over $A$ are in $\mathsf{P}$.
7. (Examples that are not regular) Let $a, b \in A$ with $a \ne b$. The language $\{a^m b^m : m \ge 0\}$, the language $\{x \in A^* : |x|_a = |x|_b\}$, and the language $\{x \in A^* : \operatorname{rev}(x) = x\}$ of all palindromes are in $\mathsf{P}$ and are not regular.
:::

## 직관

공구 상자에 드라이버와 망치를 채워 넣는 항목입니다. 하나하나는 대단하지 않지만, 이것들이 상자에 있으면 새 함수를 만날 때마다 "이것은 앞의 것들을 이렇게 이은 것이다"라고 말할 수 있습니다. 증명도 거의 모두 [[bounded-recursion-on-notation|길이가 유계인 재귀]] 한 번이거나 앞의 함수를 넣어 본 것입니다.

수를 $1^m$으로 적는 까닭은 자리를 가리키기 위해서입니다. "$x$의 다섯째 글자"를 기계에 물으려면 $5$를 적어 주어야 하는데, $1^5$로 적으면 그 길이가 곧 가리키는 자리입니다. $x$의 자리는 $|x|$ 이하이므로 이렇게 적어도 단어가 $x$보다 길어지지 않습니다. 다만 큰 수를 이렇게 적으면 단어가 아주 길어진다는 것은 잊지 말아야 합니다. (2)의 (vi)에서 거듭제곱을 $|z|$에서 자르는 것도 그 때문입니다.

(5)는 글자가 여럿인 알파벳을 $0$과 $1$만으로 바꾸어 적을 때 쓰입니다. 글자마다 같은 길이의 단어를 주면 어디서 끊어 읽을지가 정해져 있어서 되돌리기 쉽습니다. 이를테면 $0, 1, \#$를 $00, 01, 10$으로 적으면 $01\#$는 $000110$이 됩니다.

(6)과 (7)은 오토마톤과 튜링 기계를 견줍니다. 정규언어는 글자를 한 번 읽으며 유한 개의 상태만 기억해서 알아볼 수 있는 언어입니다. 다항 시간에는 그것보다 많은 일을 할 수 있습니다. 개수를 세거나, 단어를 뒤집어 견줄 수 있습니다.

## 증명

:::idea
마지막 글자를 읽는 재귀에서 시작한다. $\operatorname{drop}$은 첫 글자 지우기를 $|y|$번 되풀이한 것이고 $\operatorname{take}$는 뒤집어서 $\operatorname{drop}$을 한 것이다. 부호를 푸는 일은 후보를 만든 뒤 다시 부호로 바꾸어 맞는지 확인한다.
:::

:::hint
$\min(a, b) = a \mathbin{\dot{-}} (a \mathbin{\dot{-}} b)$이다.
:::

:::hint
$x = a^m b^m$인 $m$이 있는 것은 $x = a^{|x|_a} b^{|x|_b}$이고 $|x|_a = |x|_b$인 것과 같다.
:::

:::proof
[[polynomial-time-function|다항 시간 함수]]의 번호는 "PF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[bounded-recursion-on-notation|길이가 유계인 재귀]]의 번호는 "BR"을 붙여 인용한다. 정수의 순서는 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 재귀의 재료가 $\mathsf{FP}$의 원소라는 것은 PF (6)(상수, 사영, 이어 붙이기, 뒤집기, 같음)과 CL (1)–(4)(합성, 자리 바꾸기, 경우 나누기, 논리 연산)에 의한다. 이것을 다시 적지 않는다. BR (1)의 길이의 가정은 재귀마다 적는다. 재귀의 식이 뜻한 함수를 준다는 것은 재귀하는 단어의 길이에 대한 [[mathematical-induction|귀납법]]이다.

**(1)** 마지막 글자 $l$은 $l(\varepsilon) = \varepsilon$, $l(xa) = a$, 마지막 글자를 지운 단어 $i$는 $i(\varepsilon) = \varepsilon$, $i(xa) = x$로 정해지고 길이는 $1$ 이하, $|x|$ 이하이다. 첫 글자는 $l(\operatorname{rev}(x))$, 첫 글자를 지운 단어는 $\operatorname{rev}(i(\operatorname{rev}(x)))$이다. (iii)은 $h(\varepsilon) = \varepsilon$, $h(xa) = h(x)h(a)$이고, 늘어나는 길이가 $|h(a)|$들의 최댓값 이하이므로 BR (4)의 (i)에 의한다($A = \emptyset$이면 상수함수이다). (iv)의 함수는 $a$를 $1$로, 다른 글자를 $\varepsilon$으로 보내는 준동형이고, 관계는 그 값이 $\varepsilon$이 아니라는 것이다.

**(2)** (i) $1^{|x|}$은 모든 글자를 $1$로 보내는 준동형의 값이고, $1^{|x|+|y|} = 1^{|x|}1^{|y|}$이다.
(ii) $f(\varepsilon, y) = \varepsilon$, $f(xa, y) = f(x, y)1^{|y|}$이다. 바퀴마다 $|y|$만큼 늘어나므로 BR (4)의 (i)에 의한다.
(iii) $y$에 대한 재귀로 $f(x, \varepsilon) = 1^{|x|}$, $f(x, yb) = i(f(x, y))$로 두면 $f(x, y) = 1^{|x| \mathbin{\dot{-}} |y|}$이고 길이는 $|x|$ 이하이다. $\min(|x|, |y|) = |x| \mathbin{\dot{-}} (|x| \mathbin{\dot{-}} |y|)$이고 $\max(|x|, |y|) = |x| + (|y| \mathbin{\dot{-}} |x|)$이므로([[basic-primitive-recursive-functions|기본적인 원시 재귀 함수]]의 (6)) 나머지 둘은 (i)과의 합성이다.
(iv) $1^{|x|^0} = 1$은 상수이고 $1^{|x|^{d+1}} = 1^{|x|^d \cdot |x|}$이므로 (ii)와 $d$에 대한 귀납법으로 $1^{|x|^d}$을 얻는다. $1$을 $1^C$으로 보내는 준동형을 하고 뒤에 $1^C$을 붙인다. 입력이 여럿이면 $x$ 대신 $x_1 \cdots x_r$를 넣는다($r = 0$이면 상수이다).
(v) $q(x)$, $\varrho(x)$를 두 값이라 하고 BR (2)로 함께 재귀한다. $q(\varepsilon) = \varrho(\varepsilon) = \varepsilon$이고, $|\varrho(x)1| = |y|$이면 $q(xa) = q(x)1$, $\varrho(xa) = \varepsilon$, 아니면 $q(xa) = q(x)$, $\varrho(xa) = \varrho(x)1$이다. 조건은 $\varrho(x)1 = 1^{|y|}$이라는 같음이다. $y \ne \varepsilon$이면 $|x| = |q(x)||y| + |\varrho(x)|$, $|\varrho(x)| < |y|$가 유지되므로 [[division-and-primes-are-primitive-recursive|나눗셈과 소수는 원시 재귀]]의 (2)의 몫과 나머지이다. $y = \varepsilon$이면 조건이 성립하는 일이 없어 $q(x) = \varepsilon$, $\varrho(x) = 1^{|x|}$이고 약속한 값과 맞는다. 길이의 합은 바퀴마다 $1$ 이하로 늘어나므로 BR (4)의 (ii)에 의한다.
(vi) $y$에 대한 재귀로 $f(x, \varepsilon, z) = 1^{\min(1, |z|)}$, $f(x, yb, z) = 1^{\min(|f(x, y, z)| \cdot |x|, |z|)}$로 둔다. (ii), (iii)에 의해 재료는 $\mathsf{FP}$의 원소이고 길이는 $|z|$ 이하이다. $k = |x|^{|y|}$이라 할 때 $\min(\min(k, |z|) \cdot |x|, |z|) = \min(k|x|, |z|)$인 것을 보면 된다. $k \le |z|$이거나 $x = \varepsilon$이면 양변이 같다. $k > |z|$이고 $|x| \ge 1$이면 양변이 모두 $|z|$이다.

**(3)** (i) $\operatorname{drop}(x, y)$는 $y$에 대한 재귀로, $\operatorname{drop}(x, \varepsilon) = x$이고 $\operatorname{drop}(x, yb)$는 $\operatorname{drop}(x, y)$에서 첫 글자를 지운 단어이다. 길이는 $|x|$ 이하이다. $\operatorname{take}(x, y)$는 $x$의 끝에서 $|x| \mathbin{\dot{-}} |y|$글자를 지운 것이므로 $\operatorname{rev}(\operatorname{drop}(\operatorname{rev}(x), 1^{|x| \mathbin{\dot{-}} |y|}))$이다.
(ii) $y = \varepsilon$이면 $\varepsilon$, 아니면 $\operatorname{drop}(x, i(y))$의 첫 글자이다. $|y| > |x|$이면 $\operatorname{drop}(x, i(y)) = \varepsilon$이므로 값이 $\varepsilon$이다.
(iii) $\operatorname{at}(x, y) = \varepsilon$이면 $x$, 아니면 $\operatorname{take}(x, i(y))\, z \operatorname{drop}(x, y)$이다.
(iv) 끝의 $c$를 모두 지운 단어는 $f(\varepsilon) = \varepsilon$, $f(xc) = f(x)$, $a \ne c$에서 $f(xa) = xa$인 재귀로 정해지고 길이는 $|x|$ 이하이다. 앞의 $c$를 지우는 것은 앞뒤로 뒤집기를 한 것이다. 셋째 함수는 $1$을 $c$로 보내는 준동형을 $1^{|y| \mathbin{\dot{-}} |x|}$에 하고 $x$ 뒤에 붙인 것이다.

**(4)** (i) 차례로 $1^{|x|} = 1^{|y|}$, $1^{|x| \mathbin{\dot{-}} |y|} = \varepsilon$, 그리고 $|y| \le |x|$의 부정이다. (ii) $x$가 $y$의 앞부분인 것은 정확히 $\operatorname{take}(y, x) = x$일 때이다. $|x| > |y|$이면 왼쪽의 길이가 $|y|$라 같지 않다. $x$가 $y$의 끝부분인 것은 $\operatorname{rev}(x)$가 $\operatorname{rev}(y)$의 앞부분인 것과 같다.

**(5)** (i) $|\varphi(x)| = m|x|$는 길이의 합이다. $\varphi(x) = \varphi(x')$이면 $|x| = |x'|$이고, $j$번째 블록, 곧 $m(j - 1)$글자 뒤의 $m$글자가 $\varphi$로 $x$와 $x'$의 $j$번째 글자를 보낸 것이므로 두 글자가 같다.
(ii) $\beta : B^* \to A^*$를, $a \in A$가 있어 $u = \varphi(a)$이면 $\beta(u) = a$, 아니면 $\beta(u) = \varepsilon$으로 정한다. $\varepsilon$이 아닌 값은 유한 개의 $u$에서만 나오므로 CL (5)에 의해 $\mathsf{FP}$의 원소이다. $w \in \{1\}^*$에 대한 재귀로
$$
\begin{aligned}
&\eta(\varepsilon, y) = \varepsilon, \\
&\eta(w1, y) = \eta(w, y)\,\beta(\kappa(w, y)), \\
&\kappa(w, y) \\
&\quad = \operatorname{take}(\operatorname{drop}(y, 1^{m|w|}), 1^m)
\end{aligned}
$$
로 둔다. $1^{m|w|}$은 $1$을 $1^m$으로 보내는 준동형의 값이다. 바퀴마다 $1$ 이하로 늘어나므로 BR (4)의 (i)과 BR (1)에 의해 $\eta \in \mathsf{FP}$이다. $\eta(w, y)$는 $y$의 처음 $|w|$개의 블록을 차례로 $\beta$로 보낸 것을 이은 단어이다. $y = \varphi(x)$이면 $m \ge 1$이라 $|y| \ge |x|$이고, $|x|$개 다음의 블록은 $\varepsilon$이며 $\beta(\varepsilon) = \varepsilon$이므로 $\eta(1^{|y|}, y) = x$이다. 따라서 $y \in \varphi(A^*)$인 것은 정확히 $\varphi(\eta(1^{|y|}, y)) = y$일 때이고, $\operatorname{unblock}_\varphi(y)$는 이 등식이 성립하면 $\eta(1^{|y|}, y)$, 아니면 $\varepsilon$이다.
(iii) $L \in \mathsf{P}$이면 $\varphi(L)$은 "$y \in \varphi(A^*)$이고 $\operatorname{unblock}_\varphi(y) \in L$"인 $y$ 전체이므로 CL (4)에 의해 $\mathsf{P}$에 속한다. 거꾸로 $\varphi$가 단사이므로 $x \in L$은 $\varphi(x) \in \varphi(L)$과 같고 다시 CL (4)를 쓴다.

**(6)** $L$이 $A$ 위의 정규언어이면 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (4)에 의해 상태의 집합이 $Q = \{1, \dots, n\}$인 오토마톤 $(Q, A, \delta, q_0, F)$의 언어이다. $Q$는 입력 알파벳이므로 상태를 $Q$ 위의 길이 $1$인 단어로 본다. $f(x) = \hat{\delta}(q_0, x)$는 $f(\varepsilon) = q_0$, $f(xa) = \delta(f(x), a)$로 정해진다. $z \in Q^*$에 $z = p \in Q$이면 $\delta(p, a)$를, 길이가 $1$이 아니면 $\varepsilon$을 대응시키는 함수는 $\varepsilon$이 아닌 값이 유한 개의 $z$에서만 나오므로 CL (5)에 의해 $\mathsf{FP}$의 원소이고, $f$의 값의 길이는 $1$이다. BR (1)에 의해 $f \in \mathsf{FP}$이고, $x \in L$은 $f(x)$가 유한집합 $F$의 원소라는 것이므로 CL (4), (5)에 의해 $L \in \mathsf{P}$이다.

**(7)** $x = a^m b^m$이면 $|x|_a = |x|_b = m$이다. 따라서 첫 언어는 $x = a^{|x|_a} b^{|x|_b}$이고 $1^{|x|_a} = 1^{|x|_b}$인 $x$ 전체이다. $a^{|x|_a}$는 $a$를 그대로 두고 다른 글자를 $\varepsilon$으로 보내는 준동형의 값이고 $b^{|x|_b}$도 같다. 둘째 언어는 둘째 조건만 둔 것이고, 셋째는 $\operatorname{rev}(x) = x$이다. (1)과 CL (4)에 의해 셋 다 $\mathsf{P}$에 속한다. 정규언어가 아니라는 것은 [[languages-that-are-not-regular|정규언어가 아닌 언어]]의 (2)와 (4)이다.
:::

## 예시와 반례

:::example[자리를 읽고 고치기]
$x = 0110$이라 합시다. $\operatorname{take}(x, 1^3) = 011$, $\operatorname{drop}(x, 1^3) = 0$, $\operatorname{at}(x, 1^3) = 1$이고, $\operatorname{put}(x, 1^3, 0) = 0100$입니다. 자리가 $x$를 벗어나면 $\operatorname{take}(x, 1^6) = 0110$, $\operatorname{drop}(x, 1^6) = \varepsilon$, $\operatorname{at}(x, 1^6) = \varepsilon$, $\operatorname{put}(x, 1^6, 0) = x$입니다. $\operatorname{put}$에 빈 단어를 주면 글자를 지우는 일이 됩니다. $\operatorname{put}(x, 1^1, \varepsilon) = 110$입니다.
:::

:::example[부호 풀기]
$A = \{0, 1, \#\}$, $m = 2$이고 $\varphi(0) = 00$, $\varphi(1) = 01$, $\varphi(\#) = 10$이라 합시다. $y = 0110$이면 블록이 $01, 10$이므로 $\operatorname{unblock}_\varphi(y) = 1\#$입니다. $y = 0111$이면 둘째 블록 $11$에 해당하는 글자가 없어서 $\eta(1^4, y) = 1$이고, $\varphi(1) = 01 \ne y$이므로 값은 $\varepsilon$입니다. $y = 011$처럼 길이가 짝수가 아닌 것도 같은 확인에서 걸립니다.
:::

:::counterexample[자르지 않은 거듭제곱]
(2)의 (vi)에서 $\min$을 빼고 $1^{|x|^{|y|}}$을 값으로 하면 $\mathsf{FP}$의 원소가 아닙니다. $x = 11$로 두고 $y = 1^n$으로 하면 값의 길이가 $2^n$인데 입력의 길이는 $n + 2$이기 때문입니다. (2)의 (iv)에서는 지수 $d$가 입력이 아니라 정해 둔 수입니다.
:::

:::counterexample[길이가 다른 부호]
글자마다 길이가 다른 단어를 주면 (5)의 (i)부터 깨질 수 있습니다. $\varphi(0) = 0$, $\varphi(1) = 00$이면 $\varphi(00) = 00 = \varphi(1)$이어서 $00$이 어느 단어에서 왔는지 알 수 없습니다.
:::

## 확인 질문

:::check[x 의 한가운데 글자(길이가 홀수일 때)를 주는 함수가 다항 시간 함수라는 것을 이 항목의 번호로 보여 볼까요?]
$|x| = 2k + 1$이면 가운데 글자는 $k + 1$번째입니다. (2)의 (v)에서 $y = 11$로 두면 $1^k$을 얻고, $1$을 하나 붙여 $\operatorname{at}(x, 1^{k+1})$을 구하면 됩니다. 길이가 홀수인지는 나머지가 $1$인지로 알 수 있으므로 경우를 나누어 짝수일 때는 $\varepsilon$으로 정합니다.
:::

:::check[정규언어 L 의 여집합과, L 과 유한 개만 다른 언어도 P 에 속할까요?]
그렇습니다. 둘 다 정규언어이기도 하지만, 그것을 몰라도 (6)과 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4), (5)에서 바로 나옵니다.
:::
