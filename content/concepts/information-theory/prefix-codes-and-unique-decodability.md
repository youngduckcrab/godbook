---
title: 접두 부호와 일의 복호 가능성
title_en: Prefix Codes and Unique Decodability
aliases: [글자 부호, 접두 부호, 일의 복호 가능한 글자 부호, symbol code, prefix code, instantaneous code, uniquely decodable code]
kind: definition
proof: full
field: information-theory
msc: ["94A45"]
level: undergrad
summary: 글자마다 기호열을 하나씩 주는 글자 부호 c 와 그것을 이어 붙인 부호화 c^* 를 정의한다. 한 부호어가 다른 부호어의 앞부분이 되지 않는 것이 접두 부호이고, c^* 가 단사인 것이 일의 복호 가능한 글자 부호이다. 접두 부호는 글자가 하나이고 부호어가 빈 기호열인 경우만 빼면 일의 복호 가능하다.
requires: [set, function, injective-surjective-bijective, function-composition, finite-set, number-of-elements-is-unique, mathematical-induction, prime-number, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, string-of-symbols, block-code-and-minimum-distance]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, 식 (4.1)과 그 아래의 2* 의 정의, 식 (4.3), p.37; 식 (4.17), Definition 4.1 과 그 뒤의 두 문장, p.38–39; 같은 절의 noiseless 와 noisy 를 견주는 문단, p.40"
    checked: original
    note: "출처는 부호 알파벳이 {0, 1} 인 경우만 다루고, 이 항목은 아무 유한집합 B 로 넓혔다. 출처의 2* 는 길이가 1 이상인 이진 기호열 전체의 집합이라 빈 기호열이 들지 않는다. 그래서 출처의 1 에서 σ = σ′τ 이면 σ′ 은 σ 보다 짧고, σ 자신은 σ 의 prefix 가 아니다. 이 항목의 앞부분은 기호열 자신을 포함하므로, 접두 부호를 a ≠ a′ 인 두 글자의 부호어만 견주는 꼴로 정의한다. 식 (4.3)의 Cᴺ 이 이 항목의 c^* 를 길이가 N 인 열에서만 본 것이다. 출처의 3 은 단사를 조건에 넣고, 이 항목에서는 단사가 (2)의 (i)로 따라 나온다. 출처는 증명 없이 'It is easy to see that prefix codes are examples of the larger class of uniquely decodable codes' 라고 적고, p.40 에서도 'a prefix code and hence was uniquely decodable' 이라고 한다. 출처에는 빈 부호어가 없으므로 예외가 생기지 않는다. 이 항목은 빈 기호열도 부호어로 허락하므로, 글자가 하나이고 부호어가 빈 기호열인 경우를 (3)의 (iv)에서 따로 적었다."
  - ref: infotheo-rocq-formalization
    loc: "정의 extension 과 uniquely_decodable, 보조정리 uniq_dec_inj, information_theory/source_code.v:76–87; 정의 prefix, information_theory/kraft.v:52; 보조정리 prefix_common, information_theory/kraft.v:80–91; 정의 prefix_code 와 prefix_code_strong, 보조정리 prefix_codeP, information_theory/kraft.v:352–368"
    checked: original
    note: "출처의 extension 이 이 항목의 c^* 이고 uniquely_decodable 은 그것이 단사라는 정의이다. uniq_dec_inj 는 (3)의 (i)의 앞쪽(단사)이며 글자 하나짜리 기호열 둘을 견주는 같은 증명이다. prefix_code 는 글자에서 가는 함수가 아니라 부호어의 유한한 모임에 대한 정의이고, prefix_codeP 가 (2)의 (iv)와 같은 내용(짧은 쪽이 긴 쪽의 앞부분인지만 보면 된다)이다."
  - ref: mathlib4-information-theory
    loc: "정의 IsUniquelyDecodable, UniquelyDecodable.lean:38–42; 보조정리 IsUniquelyDecodable.epsilon_notMem 과 그 앞의 주석, UniquelyDecodable.lean:48–57"
    checked: original
    note: "출처는 글자에서 가는 함수가 아니라 기호열의 집합 S 에 대하여, S 의 원소의 열 둘을 이어 붙인 것이 같으면 두 열이 같다는 것으로 정의한다. epsilon_notMem 은 (3)의 (i)의 뒤쪽(빈 기호열이 부호어가 아니다)이다. 출처는 빈 기호열 하나와 둘을 이어 붙인 것을 견주고, 이 항목은 글자 하나짜리 기호열과 빈 기호열을 견준다."
  - ref: foldes-mcmillan-theorem
    loc: "p.1, 첫 문단"
    checked: original
    note: "출처는 A 위의 기호열의 유한집합 C 에 대하여, 이어 붙이는 함수가 C 의 원소의 기호열 전체에서 단사이면 C 를 'uniquely decipherable code' 라 부른다. (3)의 정의와 같은 조건을 부호어의 집합으로 말한 것이다."
  - ref: afp-huffman-algorithm
    loc: "Binary Trees 소절, Huffman.thy:71–85"
    checked: original
    note: "출처는 한 부호어가 다른 부호어의 앞부분이 아닌 부호를 prefix code 라 부른다. 각주에서 글자가 하나뿐이고 그 부호어가 비어 있으면 글자의 개수를 되찾을 수 없다고 적는다. 반례 '접두 부호인데 일의 복호 가능하지 않은 글자 부호: 글자 하나와 빈 부호어'와 같은 경우이다. 출처는 이어서 접두 부호가 아니어서 서로 다른 세 글이 모두 111 이 되는 부호를 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
기호열과 $X^*$, 길이 $\operatorname{len}$, 빈 기호열 $\varepsilon$, $\langle a_1, \dots, a_n \rangle$, 이어 붙이기 $\frown$, 앞부분은 [[string-of-symbols|기호열]]의 것이다. 유한집합은 [[finite-set|유한집합과 원소의 개수]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. 실수의 유한 합 $\sum_{i=1}^{n}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

$A$와 $B$는 공집합이 아닌 유한집합이다. 이 강의에서 **알파벳**은 이런 유한집합을 뜻할 뿐이고, 수리논리 입문 강의에서 언어의 기호를 모은 알파벳과 다른 뜻이다.

**글자 부호.** 함수 $c : A \to B^*$를 $B$ 위의 $A$의 **글자 부호**(symbol code)라 한다. $A$를 **원천 알파벳**(source alphabet), $B$를 **부호 알파벳**(code alphabet)이라 하고, $a \in A$에서의 값 $c(a)$를 $a$의 **부호어**(codeword)라 한다. 부호어의 길이는 글자마다 달라도 되고, 부호어가 $\varepsilon$이어도 된다.

**이어 붙인 부호화.** 글자 부호 $c$에 대하여 기호열의 (7)(기호열에 대한 재귀)을 $(t, a)$에서의 값이 $t \frown c(a)$인 함수 $B^* \times A \to B^*$에 써서
$$
\begin{gathered}
c^*(\varepsilon) = \varepsilon, \\
c^*(s \frown \langle a \rangle) = c^*(s) \frown c(a) \\
(s \in A^*,\ a \in A)
\end{gathered}
$$
인 함수 $c^* : A^* \to B^*$를 정하고, $c$를 **이어 붙인 부호화**(extension of $c$)라 한다.

**접두 부호.** 글자 부호 $c$가 **접두 부호**(prefix code)인 것은 정확히 $a \ne a'$인 모든 $a, a' \in A$에서 $c(a)$가 $c(a')$의 앞부분이 아닐 때이다.

**일의 복호 가능.** 글자 부호 $c$가 **일의 복호 가능**(uniquely decodable)한 것은 정확히 $c^* : A^* \to B^*$가 단사일 때이다.

**부호 이론의 부호어와의 관계.** [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 부호어는 유한체 $F$에서 $F^n$의 부분집합인 블록 부호의 원소이다. 이 항목의 부호어는 글자 부호의 값인 기호열이고 길이가 하나로 정해져 있지 않다. $B$가 유한체 $F$이고 모든 $a \in A$에서 $\operatorname{len}(c(a))$가 같은 자연수 $n$이면, 부호어 전체의 집합 $\{c(a) : a \in A\}$는 $F$ 위의 길이 $n$인 블록 부호이고 그 원소가 두 뜻 모두에서 부호어이다.

다음이 성립한다. 아래에서 $c : A \to B^*$는 글자 부호이고 $a, a' \in A$, $s, t \in A^*$이다.

1. (이어 붙인 부호화의 성질)
   - (i) $c^*(\langle a \rangle) = c(a)$이다.
   - (ii) $c^*(s \frown t) = c^*(s) \frown c^*(t)$이다.
   - (iii) $\operatorname{len}(c^*(s)) = \sum_{i=1}^{\operatorname{len}(s)} \operatorname{len}(c(s(i)))$이다.
   - (iv) $k$, $L$이 정수이고 모든 $b \in A$에서 $k \le \operatorname{len}(c(b)) \le L$이면 $k \operatorname{len}(s) \le \operatorname{len}(c^*(s)) \le L \operatorname{len}(s)$이다.
2. (접두 부호)
   - (i) 접두 부호는 단사이다.
   - (ii) $|A| = 1$이면 모든 글자 부호 $c : A \to B^*$가 접두 부호이다.
   - (iii) $|A| \ge 2$이고 $c$가 접두 부호이면 모든 $a \in A$에서 $c(a) \ne \varepsilon$이다.
   - (iv) (짧은 쪽만 보기) $a \ne a'$이고 $\operatorname{len}(c(a)) \le \operatorname{len}(c(a'))$인 모든 $a, a' \in A$에서 $c(a)$가 $c(a')$의 앞부분이 아니면 $c$는 접두 부호이다.
   - (v) (첫 부호어 읽기) $c$가 접두 부호이고 $u, u' \in B^*$이며 $c(a) \frown u = c(a') \frown u'$이면 $a = a'$이고 $u = u'$이다.
   - (vi) (글자 바꾸기) $A'$이 공집합이 아닌 유한집합이고 $\varphi : A' \to A$가 단사이며 $c$가 접두 부호이면 $c \circ \varphi : A' \to B^*$도 접두 부호이다.
3. (일의 복호 가능성)
   - (i) $c$가 일의 복호 가능하면 $c$는 단사이고 모든 $a \in A$에서 $c(a) \ne \varepsilon$이다.
   - (ii) $c$가 접두 부호이고 모든 $a \in A$에서 $c(a) \ne \varepsilon$이면 $c$는 일의 복호 가능하다. 특히 $|A| \ge 2$이면 모든 접두 부호 $c : A \to B^*$가 일의 복호 가능하다.
   - (iii) $A = \{a\}$이면, $c$가 일의 복호 가능한 것은 정확히 $c(a) \ne \varepsilon$일 때이다.
   - (iv) $c$가 접두 부호이면서 일의 복호 가능하지 않은 것은 정확히 $|A| = 1$이고 하나뿐인 부호어가 $\varepsilon$일 때이다.
   - (v) $|B| = 1$이고 $c$가 일의 복호 가능하면 $|A| = 1$이다.
:::

:::english
Strings, $X^*$, the length $\operatorname{len}$, the empty string $\varepsilon$, concatenation $\frown$ and prefixes are as in the entry on strings of symbols. $A$ and $B$ are non-empty finite sets.

A function $c : A \to B^*$ is called a symbol code for $A$ over $B$; $A$ is the source alphabet, $B$ the code alphabet, and $c(a)$ the codeword of $a$. The empty string is allowed as a codeword. The extension $c^* : A^* \to B^*$ is defined recursively by $c^*(\varepsilon) = \varepsilon$ and $c^*(s \frown \langle a \rangle) = c^*(s) \frown c(a)$.

The code $c$ is a prefix code if, for all $a \ne a'$ in $A$, $c(a)$ is not a prefix of $c(a')$. It is uniquely decodable if $c^*$ is injective.

(In coding theory a codeword is an element of a block code, a subset of $F^n$ for a finite field $F$. If $B$ is a finite field $F$ and all codewords $c(a)$ have the same length $n \ge 1$, then the set of all $c(a)$ is a block code of length $n$ over $F$, and its elements are codewords in both senses.)

1. (i) $c^*(\langle a \rangle) = c(a)$. (ii) $c^*(s \frown t) = c^*(s) \frown c^*(t)$. (iii) $\operatorname{len}(c^*(s))$ is the sum of $\operatorname{len}(c(s(i)))$ over $1 \le i \le \operatorname{len}(s)$. (iv) If $k \le \operatorname{len}(c(b)) \le L$ for all $b \in A$, with $k$, $L$ integers, then $k \operatorname{len}(s) \le \operatorname{len}(c^*(s)) \le L \operatorname{len}(s)$.
2. (i) A prefix code is injective. (ii) If $|A| = 1$, every symbol code $A \to B^*$ is a prefix code. (iii) If $|A| \ge 2$ and $c$ is a prefix code, no codeword is empty. (iv) If $c(a)$ is not a prefix of $c(a')$ whenever $a \ne a'$ and $\operatorname{len}(c(a)) \le \operatorname{len}(c(a'))$, then $c$ is a prefix code. (v) If $c$ is a prefix code and $c(a) \frown u = c(a') \frown u'$, then $a = a'$ and $u = u'$. (vi) If $A'$ is a non-empty finite set, $\varphi : A' \to A$ is injective and $c$ is a prefix code, then $c \circ \varphi$ is a prefix code.
3. (i) If $c$ is uniquely decodable, then $c$ is injective and no codeword is empty. (ii) A prefix code without empty codewords is uniquely decodable; in particular, if $|A| \ge 2$, every prefix code $A \to B^*$ is uniquely decodable. (iii) If $A = \{a\}$, then $c$ is uniquely decodable exactly when $c(a) \ne \varepsilon$. (iv) $c$ is a prefix code but not uniquely decodable exactly when $|A| = 1$ and its only codeword is $\varepsilon$. (v) If $|B| = 1$ and $c$ is uniquely decodable, then $|A| = 1$.
:::

## 직관

글을 $0$과 $1$로 옮길 때 글자마다 짧은 기호열을 하나씩 정해 두고 차례로 이어 적는다고 합시다. 서로 다른 글자에 길이가 같은 서로 다른 기호열을 주었으면 받는 쪽은 정해진 자리마다 끊어 읽으면 됩니다. 길이가 다르면 어디서 끊어야 할지가 문제입니다. 쉼표를 따로 보내지 않으므로, 이어 적은 결과만 보고도 원래의 글이 하나로 정해져야 합니다. 이것이 일의 복호 가능성이고, 수학으로는 $c^*$가 단사라는 한마디입니다.

접두 부호는 이것을 보장하는 간단한 조건입니다. 왼쪽부터 읽다가 부호어 하나가 완성되면 바로 끊어도 됩니다. 지금 읽은 것이 더 긴 다른 부호어의 앞쪽일 염려가 없기 때문입니다. (2)의 (v)가 바로 이 말입니다. 그 뒤 남은 기호열에 같은 일을 되풀이하는 것이 (3)의 (ii)의 증명입니다.

되풀이가 끝나려면 한 번 읽을 때마다 무언가는 읽어야 합니다. 부호어가 빈 기호열이면 글자가 몇 번 나왔는지 알 수 없습니다. 글자가 둘 이상인 접두 부호에서는 빈 부호어가 저절로 배제되지만, 글자가 하나뿐이면 견줄 다른 글자가 없어서 $c(a) = \varepsilon$도 접두 부호가 됩니다. 그래서 이 한 경우만 따로 적어야 합니다.

## 성질의 증명

:::proof
기호열의 성질은 [[string-of-symbols|기호열]]의 번호로 인용한다. 정수의 부등식은 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)과 [[prime-number]]의 (Z1)로 다루고, 귀납법은 [[mathematical-induction]]의 것이다. 길이는 정수이므로 실수이고, 정수끼리의 합과 순서는 실수로 보아도 같다([[real-number-arithmetic]]의 (K7), [[order-properties-of-reals]]의 (10)).

**(1)의 (i).** 기호열의 (3)의 (ii)에 의해 $\langle a \rangle = \varepsilon \frown \langle a \rangle$이므로 $c^*(\langle a \rangle) = c^*(\varepsilon) \frown c(a) = \varepsilon \frown c(a) = c(a)$이다.

**(1)의 (ii).** $t$의 길이에 대한 귀납법으로 보인다. $t = \varepsilon$이면 양변이 $c^*(s)$이다. $t$의 길이가 $n + 1$이면 기호열의 (4)의 (i)에 의해 $t = t' \frown \langle a \rangle$이고 $\operatorname{len}(t') = n$이다. 결합법칙(기호열의 (3)의 (iii))과 귀납 가정에 의해
$$
\begin{aligned}
c^*(s \frown t) &= c^*((s \frown t') \frown \langle a \rangle) \\
&= c^*(s \frown t') \frown c(a) \\
&= c^*(s) \frown c^*(t') \frown c(a) \\
&= c^*(s) \frown c^*(t)
\end{aligned}
$$
이다.

**(1)의 (iii)과 (iv).** $s$의 길이에 대한 귀납법으로 보인다. $s = \varepsilon$이면 (iii)의 양변은 $0$이고(빈 합), (iv)의 세 수도 모두 $0$이다. $s = s' \frown \langle a \rangle$이고 $\operatorname{len}(s') = n$이라 하자. 기호열의 (3)의 (i)에 의해 $\operatorname{len}(c^*(s)) = \operatorname{len}(c^*(s')) + \operatorname{len}(c(a))$이다. $s(n+1) = a$이고 $1 \le i \le n$에서 $s(i) = s'(i)$이므로, 귀납 가정과 [[finite-sum-of-reals|실수의 유한 합]]의 (3), (4)에 의해 (iii)이 성립한다. (iv)는 귀납 가정의 $kn \le \operatorname{len}(c^*(s')) \le Ln$에 $k \le \operatorname{len}(c(a)) \le L$을 더하면 된다.

**(2)의 (i).** $c$가 접두 부호이고 $c(a) = c(a')$이라 하자. 기호열의 (5)의 (ii)에 의해 $c(a)$는 자기 자신 $c(a')$의 앞부분이므로 $a = a'$이다.

**(2)의 (ii).** $|A| = 1$이면 $a \ne a'$인 $a, a' \in A$가 없으므로 조건이 저절로 성립한다.

**(2)의 (iii).** $a \in A$이고 $c(a) = \varepsilon$이라 하자. $|A| \ge 2$이므로 $a$와 다른 $a' \in A$가 있다. 기호열의 (5)의 (ii)에 의해 $\varepsilon$은 $c(a')$의 앞부분이므로 $c$는 접두 부호가 아니다.

**(2)의 (iv).** $a \ne a'$이고 $c(a)$가 $c(a')$의 앞부분이라 하자. 기호열의 (5)의 (i)에 의해 $\operatorname{len}(c(a)) \le \operatorname{len}(c(a'))$이므로 가정에 어긋난다. 따라서 $c$는 접두 부호이다.

**(2)의 (v).** 기호열의 (5)의 (iii)에 의해 $c(a)$가 $c(a')$의 앞부분이거나 $c(a')$이 $c(a)$의 앞부분이다. $c$가 접두 부호이므로 어느 경우에나 $a = a'$이다. 그러면 $c(a) \frown u = c(a) \frown u'$이므로 기호열의 (3)의 (iv)(소거)에 의해 $u = u'$이다.

**(2)의 (vi).** $x, x' \in A'$이고 $x \ne x'$이면 $\varphi(x) \ne \varphi(x')$이므로 $c(\varphi(x))$는 $c(\varphi(x'))$의 앞부분이 아니다.

**(3)의 (i).** $c^*$가 단사라 하자. $c(a) = c(a')$이면 (1)의 (i)에 의해 $c^*(\langle a \rangle) = c^*(\langle a' \rangle)$이므로 $\langle a \rangle = \langle a' \rangle$이고, 기호열의 (2)에 의해 $a = a'$이다. $c(a) = \varepsilon$이면 $c^*(\langle a \rangle) = \varepsilon = c^*(\varepsilon)$이므로 $\langle a \rangle = \varepsilon$이 되어, 두 기호열의 길이가 $1$과 $0$인 것에 어긋난다.

**(3)의 (ii).** $c$가 접두 부호이고 부호어가 모두 $\varepsilon$이 아니라 하자. $0$ 이상인 정수 $n$에 대하여 "$\operatorname{len}(s) = n$이고 $c^*(s) = c^*(t)$인 모든 $s, t \in A^*$에서 $s = t$이다"를 $n$에 대한 귀납법으로 보인다. 부호어의 길이는 모두 $1$ 이상이므로 (1)의 (iv)에 의해 모든 $t \in A^*$에서 $\operatorname{len}(t) \le \operatorname{len}(c^*(t))$이다.

$n = 0$이면 $s = \varepsilon$이고 $c^*(t) = \varepsilon$이므로 $\operatorname{len}(t) \le 0$, 곧 $t = \varepsilon = s$이다.

$\operatorname{len}(s) = n + 1$이고 $c^*(s) = c^*(t)$라 하자. $\operatorname{len}(c^*(t)) = \operatorname{len}(c^*(s)) \ge n + 1 \ge 1$이고 $c^*(\varepsilon) = \varepsilon$이므로 $t \ne \varepsilon$이다. 기호열의 (4)의 (ii)에 의해 $s = \langle a \rangle \frown s'$, $t = \langle a' \rangle \frown t'$로 쓸 수 있고 $\operatorname{len}(s') = n$이다. (1)의 (i), (ii)에 의해
$$
c(a) \frown c^*(s') = c(a') \frown c^*(t')
$$
이므로 (2)의 (v)에 의해 $a = a'$이고 $c^*(s') = c^*(t')$이다. 귀납 가정에 의해 $s' = t'$이고, 따라서 $s = t$이다.

이로써 $c^*$는 단사이다. $|A| \ge 2$이면 (2)의 (iii)에 의해 부호어가 모두 $\varepsilon$이 아니므로 둘째 문장이 나온다.

**(3)의 (iii).** (2)의 (ii)에 의해 $c$는 접두 부호이다. $c(a) \ne \varepsilon$이면 (ii)에 의해 일의 복호 가능하고, 역은 (i)이다.

**(3)의 (iv).** $c$가 접두 부호이고 일의 복호 가능하지 않으면, (ii)에 의해 $|A| \ge 2$일 수 없다. $A \ne \emptyset$이므로 $|A| = 1$이고 (iii)에 의해 부호어는 $\varepsilon$이다. 역은 (2)의 (ii)와 (iii)이다.

**(3)의 (v).** $B = \{b\}$이면, 길이가 같은 두 $B$ 위의 기호열은 모든 자리에서 값이 $b$이므로 기호열의 (1)에 의해 같다. $a, a' \in A$라 하자. (1)의 (i), (ii)에 의해 $c^*(\langle a \rangle \frown \langle a' \rangle) = c(a) \frown c(a')$과 $c^*(\langle a' \rangle \frown \langle a \rangle) = c(a') \frown c(a)$는 길이가 같으므로 같다. $c^*$가 단사이므로 $\langle a, a' \rangle = \langle a', a \rangle$이고 $a = a'$이다. $A$는 공집합이 아니고 서로 다른 두 원소를 갖지 않으므로 $|A| = 1$이다.
:::

## 예시와 반례

예시에서 $B = \{0, 1\}$ 위의 기호열 $\langle 0, 1, 1 \rangle$을 $011$처럼 줄여 쓰고, $x$, $y$, $z$는 서로 다른 글자입니다.

:::example[부호어가 0, 10, 11 인 접두 부호]
$A = \{x, y, z\}$이고 $c(x) = 0$, $c(y) = 10$, $c(z) = 11$이라 합시다. $0$은 $1$로 시작하는 두 부호어의 앞부분이 아니고, $10$과 $11$은 길이가 같은 다른 기호열이므로 서로 앞부분이 아닙니다. (2)의 (iv)에 의해 이것으로 $c$는 접두 부호입니다. $c^*(\langle x, z, y \rangle) = 01110$입니다. 거꾸로 $01110$을 왼쪽부터 읽으면 $0$에서 $x$, 다음 $11$에서 $z$, 다음 $10$에서 $y$가 나옵니다. (3)의 (ii)에 의해 다른 글은 $01110$이 되지 않습니다.
:::

:::counterexample[접두 부호가 아니어도 일의 복호 가능할 수 있다: 부호어 0, 01]
$A = \{x, y\}$이고 $c(x) = 0$, $c(y) = 01$이면 $0$이 $01$의 앞부분이므로 접두 부호가 아닙니다. 그러나 $c^*$는 단사입니다. $c^*(s) = c^*(t)$라 하고 $s$의 길이에 대한 귀납법을 씁니다. $s = \varepsilon$이면 $c^*(t) = \varepsilon$이고, 부호어의 길이가 모두 $1$ 이상이므로 (1)의 (iv)에 의해 $t = \varepsilon$입니다. $s \ne \varepsilon$이면 $c^*(s) \ne \varepsilon$이므로 $t \ne \varepsilon$이고, $s$의 맨 끝 글자는 $c^*(s)$의 맨 끝 기호가 $0$이면 $x$, $1$이면 $y$입니다. $t$도 마찬가지이므로 두 맨 끝 글자가 같고, 같은 부호어를 오른쪽에서 소거하면([[string-of-symbols|기호열]]의 (3)의 (iv)) 귀납 가정을 쓸 수 있습니다. 다만 왼쪽부터 읽을 때 $0$을 보고는 바로 끊을 수 없고 다음 기호까지 보아야 합니다.
:::

:::counterexample[단사인데 일의 복호 가능하지 않은 글자 부호: 부호어 0, 1, 01]
$A = \{x, y, z\}$이고 $c(x) = 0$, $c(y) = 1$, $c(z) = 01$이면 $c$는 단사입니다. 그런데 $c^*(\langle x, y \rangle) = 01 = c^*(\langle z \rangle)$이므로 $c^*$는 단사가 아닙니다. 글자 하나씩은 구별되어도 이어 적으면 구별되지 않습니다.
:::

:::counterexample[접두 부호인데 일의 복호 가능하지 않은 글자 부호: 글자 하나와 빈 부호어]
$A = \{x\}$이고 $c(x) = \varepsilon$이면 (2)의 (ii)에 의해 접두 부호입니다. 그러나 모든 $s \in A^*$에서 $c^*(s) = \varepsilon$이므로 $\langle x \rangle$와 $\langle x, x \rangle$가 구별되지 않습니다. (3)의 (iv)에 의해 이런 일은 이 꼴에서만 일어납니다.
:::

## 확인 질문

:::check[글자 부호 $c$가 단사이고 부호어의 길이가 모두 같으면 접두 부호인가?]
그렇습니다. $a \ne a'$이고 $c(a)$가 $c(a')$의 앞부분이면, 길이가 같으므로 [[string-of-symbols|기호열]]의 (5)의 (i)에 의해 $c(a) = c(a')$이 되어 단사에 어긋납니다. 길이가 모두 $0$이고 단사인 경우는 글자가 하나일 때뿐이고, 그때는 (3)의 (iv)의 예외입니다.
:::

:::check[$c(x) = 0$, $c(y) = 10$, $c(z) = 01$인 글자 부호는 일의 복호 가능한가?]
아닙니다. $c^*(\langle x, y \rangle) = 010 = c^*(\langle z, x \rangle)$입니다.
:::

:::check[부호어에 빈 기호열이 있고 $|A| \ge 2$인 글자 부호가 접두 부호이거나 일의 복호 가능할 수 있는가?]
둘 다 안 됩니다. 접두 부호가 아니라는 것은 (2)의 (iii)이고, 일의 복호 가능하지 않다는 것은 (3)의 (i)입니다. 뒤의 것은 $|A| = 1$이어도 성립합니다.
:::
