---
title: 크래프트 부등식의 역
title_en: Converse of Kraft's Inequality
aliases: [크래프트의 역, converse of Kraft's inequality, Kraft's theorem]
kind: theorem
proof: full
field: information-theory
msc: ["94A45"]
level: undergrad
summary: 글자마다 정해 둔 길이가 크래프트 부등식을 만족하면 부호어의 길이가 꼭 그만큼인 접두 부호가 있다. 기호열을 d 진법의 수로 읽고, 짧은 것부터 차례로 부호어를 놓는다. 따라서 일의 복호 가능한 글자 부호는 부호어의 길이를 그대로 둔 접두 부호로 바꿀 수 있다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, mathematical-induction, well-ordering-principle, even-and-odd, division-theorem, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, real-power, finite-sum-of-reals, sum-over-a-finite-set, string-of-symbols, prefix-codes-and-unique-decodability, kraft-mcmillan-inequality]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, Lemma 4.2 의 3, 식 (4.20), (4.21), Exercise 4.3 과 각주 104, p.39"
    checked: original
    note: "출처는 부호 알파벳이 {0, 1} 일 때 (2)의 첫 문장을 진술하고, 글자가 가산 무한히 많은 경우도 함께 말한다. 증명은 연습문제로 남기고 각주에서 다른 책과 강의록을 가리킨다. 이 항목은 글자의 집합이 유한한 경우만 다루고 부호 알파벳은 아무 유한집합이다."
  - ref: infotheo-rocq-formalization
    loc: "정의 nat_of_ary, 보조정리 nat_of_ary_cat, nat_of_ary_ub, prefix_modn, information_theory/kraft.v:197–267; 정의 w 와 sigma, information_theory/kraft.v:390–391, 437–439; 보조정리 w_ub 와 w_sub, information_theory/kraft.v:603–631; 보조정리 kraft_implies_prefix, information_theory/kraft.v:672–738"
    checked: original
    note: "이 항목의 증명의 뼈대이다. 출처의 nat_of_ary 가 이 항목의 자릿값 dval 이고, nat_of_ary_cat, nat_of_ary_ub, prefix_modn 이 (1)의 (i), (ii)의 부등식, (iii)의 한 방향에 해당한다. w 가 (2)의 s_i 이다. 출처는 알파벳의 크기가 2 이상이고 길이가 모두 0 이 아니며 처음부터 커지는 순서로 놓여 있다고 가정한다. 이 항목은 크기 1 과 길이 0 도 허락하고, 순서대로 늘어놓을 수 있다는 것도 증명한다. kraft_implies_prefix 의 결론은 접두 부호가 있다는 것까지이고, 길이는 보조정리 size_sigma(kraft.v:449–452)에 따로 있다."
  - ref: afp-huffman-algorithm
    loc: "Binary Codes 소절, Huffman.thy:38–47"
    checked: original
    note: "출처의 부호 C₁ 의 부호어 0, 10, 110, 111 과 길이 1, 2, 3, 3 은 예시 '이진 부호 알파벳에서 길이 1, 2, 3, 3'의 것과 같다. 출처는 네 글자의 확률 1/2, 1/4, 1/8, 1/8 에서 길이를 정하고 이 부호를 바로 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호, 부호어, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이고, 크래프트 합 $\operatorname{Kr}(c)$는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 것이다. 기호열과 길이 $\operatorname{len}$, 이어 붙이기 $\frown$, 앞부분은 [[string-of-symbols|기호열]]의 것이다. 거듭제곱 $d^k$와 $d^{-k}$는 [[power-of-a-real-number|실수의 거듭제곱]]과 [[real-power|양수의 실수 거듭제곱]]의 것이고, 합은 [[finite-sum-of-reals|실수의 유한 합]]과 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

$A$, $B$는 공집합이 아닌 유한집합이고 $d = |B|$이다. $d \ge 1$이고, $d = 1$이어도 된다. $n \ge 0$이 정수일 때 $\{0, \dots, d^n - 1\}$은 $0 \le k \le d^n - 1$인 정수 $k$ 전체의 집합이다.

**자릿값.** $\beta : B \to \{0, \dots, d - 1\}$이 전단사라 하자(이런 $\beta$가 있다는 것은 증명 첫머리에서 보인다). 기호열의 (7)(기호열에 대한 재귀)에 의해
$$
\begin{gathered}
\operatorname{dval}_\beta(\varepsilon) = 0, \\
\operatorname{dval}_\beta(s \frown \langle b \rangle) = d \cdot \operatorname{dval}_\beta(s) + \beta(b) \\
(s \in B^*,\ b \in B)
\end{gathered}
$$
인 함수 $\operatorname{dval}_\beta : B^* \to \mathbb{Z}$가 하나로 정해진다. $\operatorname{dval}_\beta(s)$를 $s$의 ($\beta$에 대한) **자릿값**이라 한다. $B = \{0, 1\}$이고 $\beta(b) = b$이면 $s$를 이진법으로 적은 수로 읽은 값이다.

다음이 성립한다.

1. (자릿값) $\beta : B \to \{0, \dots, d-1\}$이 전단사이고 $u, v \in B^*$라 하자.
   - (i) $\operatorname{dval}_\beta(u \frown v) = d^{\operatorname{len}(v)} \operatorname{dval}_\beta(u) + \operatorname{dval}_\beta(v)$이다.
   - (ii) $0$ 이상인 정수 $n$에 대하여, 길이가 $n$인 $B$ 위의 기호열을 그 자릿값으로 보내는 함수는 길이가 $n$인 기호열 전체의 집합에서 $\{0, \dots, d^n - 1\}$로의 전단사이다.
   - (iii) (앞부분의 자릿값) $m = \operatorname{len}(u) \le n = \operatorname{len}(v)$라 하고 $D = d^{\,n-m}$, $k = \operatorname{dval}_\beta(u)$로 두자. $u$가 $v$의 앞부분인 것은 정확히
     $$
     Dk \le \operatorname{dval}_\beta(v) < D(k + 1)
     $$
     일 때, 곧 $\operatorname{dval}_\beta(v)$를 $D$로 나눈 몫이 $k$일 때이다.
2. (크래프트 부등식의 역) 함수 $\ell : A \to \mathbb{Z}$의 값이 모두 $0$ 이상이고
   $$
   \sum_{a \in A} d^{-\ell(a)} \le 1
   $$
   이면, 모든 $a \in A$에서 $\operatorname{len}(c(a)) = \ell(a)$인 접두 부호 $c : A \to B^*$가 있다. 더 자세히 다음과 같다. $m = |A|$라 하자.
   - (i) $A$의 원소를 $a_1, \dots, a_m$으로 빠짐없이 한 번씩 늘어놓아 $1 \le i \le j \le m$일 때 $\ell(a_i) \le \ell(a_j)$가 되게 할 수 있다.
   - (ii) (i)과 같이 늘어놓고 $\ell_i = \ell(a_i)$로 쓰자. $1 \le i \le m$인 정수 $i$마다 $s_i = \sum_{j=1}^{i-1} d^{\,\ell_i - \ell_j}$는 $\{0, \dots, d^{\,\ell_i} - 1\}$의 원소이다. $\beta : B \to \{0, \dots, d-1\}$이 전단사일 때, $c(a_i)$를 길이가 $\ell_i$이고 자릿값 $\operatorname{dval}_\beta$가 $s_i$인 하나뿐인 기호열로 정하면 $c$는 접두 부호이다.
3. (길이의 판정) $\ell : A \to \mathbb{Z}$가 값이 모두 $0$ 이상인 함수일 때 다음이 성립한다.
   - (i) 모든 $a$에서 $\operatorname{len}(c(a)) = \ell(a)$인 접두 부호 $c : A \to B^*$가 있는 것은 정확히 $\sum_{a \in A} d^{-\ell(a)} \le 1$일 때이다.
   - (ii) 모든 $a$에서 $\operatorname{len}(c(a)) = \ell(a)$인 일의 복호 가능한 글자 부호 $c : A \to B^*$가 있는 것은 정확히 $\sum_{a \in A} d^{-\ell(a)} \le 1$이고 모든 $a$에서 $\ell(a) \ge 1$일 때이다.
4. (접두 부호로 바꾸기) $c : A \to B^*$가 일의 복호 가능한 글자 부호이면, 모든 $a \in A$에서 $\operatorname{len}(c'(a)) = \operatorname{len}(c(a))$인 접두 부호 $c' : A \to B^*$가 있다.
:::

:::english
Symbol codes, codewords, prefix codes and unique decodability are as in the entry on prefix codes and unique decodability, and the Kraft sum is as in the entry on the Kraft–McMillan inequality. $A$ and $B$ are non-empty finite sets and $d = |B| \ge 1$.

Let $\beta : B \to \{0, \dots, d-1\}$ be a bijection (one exists). The digit value $\operatorname{dval}_\beta : B^* \to \mathbb{Z}$ is defined recursively by $\operatorname{dval}_\beta(\varepsilon) = 0$ and $\operatorname{dval}_\beta(s \frown \langle b \rangle) = d \cdot \operatorname{dval}_\beta(s) + \beta(b)$.

1. (i) $\operatorname{dval}_\beta(u \frown v) = d^{\operatorname{len}(v)} \operatorname{dval}_\beta(u) + \operatorname{dval}_\beta(v)$. (ii) For each integer $n \ge 0$, $\operatorname{dval}_\beta$ restricts to a bijection from the set of strings of length $n$ over $B$ onto $\{0, \dots, d^n - 1\}$. (iii) If $m = \operatorname{len}(u) \le n = \operatorname{len}(v)$, then $u$ is a prefix of $v$ if and only if $d^{\,n-m} \operatorname{dval}_\beta(u) \le \operatorname{dval}_\beta(v) < d^{\,n-m}(\operatorname{dval}_\beta(u) + 1)$, that is, the quotient of $\operatorname{dval}_\beta(v)$ by $d^{\,n-m}$ is $\operatorname{dval}_\beta(u)$.
2. (Converse of Kraft's inequality) Let $\ell : A \to \mathbb{Z}$ take values $\ge 0$ with $\sum_{a \in A} d^{-\ell(a)} \le 1$. Then there is a prefix code $c : A \to B^*$ with $\operatorname{len}(c(a)) = \ell(a)$ for all $a \in A$. More precisely, with $m = |A|$: (i) the elements of $A$ can be listed without repetition as $a_1, \dots, a_m$ so that $\ell(a_i) \le \ell(a_j)$ for $i \le j$. (ii) Given such a listing, put $\ell_i = \ell(a_i)$ and $s_i = \sum_{j=1}^{i-1} d^{\,\ell_i - \ell_j}$. Then $s_i \in \{0, \dots, d^{\,\ell_i} - 1\}$, and letting $c(a_i)$ be the unique string of length $\ell_i$ with digit value $s_i$ defines a prefix code.
3. Let $\ell : A \to \mathbb{Z}$ take values $\ge 0$. (i) A prefix code with codeword lengths $\ell(a)$ exists if and only if $\sum_{a \in A} d^{-\ell(a)} \le 1$. (ii) A uniquely decodable symbol code with codeword lengths $\ell(a)$ exists if and only if $\sum_{a \in A} d^{-\ell(a)} \le 1$ and $\ell(a) \ge 1$ for all $a$.
4. If $c : A \to B^*$ is uniquely decodable, there is a prefix code $c' : A \to B^*$ with $\operatorname{len}(c'(a)) = \operatorname{len}(c(a))$ for all $a \in A$.
:::

## 직관

크래프트 부등식은 길이가 $\ell$인 부호어의 값이 $d^{-\ell}$이고 쓸 수 있는 것이 모두 $1$이라는 말이었습니다. 이 항목은 거꾸로, 값의 합이 $1$을 넘지 않으면 그 길이들로 실제로 접두 부호를 만들 수 있다고 말합니다.

$d \ge 2$일 때, $0$ 이상 $1$ 미만인 수를 $d$진법의 소수로 적는다고 생각하면 그림이 보입니다. 어떤 길이 $\ell$인 기호열로 시작하는 소수들은 길이가 $d^{-\ell}$인 구간을 이룹니다. 접두 부호를 만드는 일은 길이가 $d^{-\ell(a)}$인 구간들을 겹치지 않게 놓는 일입니다. 큰 구간, 곧 짧은 부호어부터 왼쪽에 붙여 차례로 놓습니다. 앞에 놓인 구간의 길이가 모두 지금 놓을 구간의 길이의 정수배이므로, 새 구간의 왼쪽 끝은 늘 소수점 아래 $\ell(a)$자리에서 끝나는 수입니다. 그 자리의 숫자들이 부호어입니다. 합이 $1$ 이하이므로 끝까지 자리가 모자라지 않습니다.

증명에서는 구간 대신 정수를 씁니다. 왼쪽 끝에 $d^{\ell_i}$을 곱한 것이 $s_i$이고, (1)의 (iii)은 "구간이 다른 구간 안에 든다"를 자릿값의 부등식으로 옮긴 것입니다.

(4)는 부호어의 길이만 따질 때에는 접두 부호만 생각해도 된다는 뜻입니다. 끊어 읽기 불편한 일의 복호 가능한 글자 부호가 있어도, 같은 길이의 접두 부호가 늘 있습니다.

## 증명

:::idea
기호열을 $d$진법의 수로 읽으면 길이가 $n$인 기호열이 $0$부터 $d^n - 1$까지의 정수와 하나씩 짝지어지고, 앞부분은 $d$의 거듭제곱으로 나눈 몫이 된다. 글자를 길이가 커지는 순서로 늘어놓고, 앞에 놓은 것들이 차지한 만큼 건너뛴 자리에 다음 부호어를 놓는다.
:::

:::proof
기호열의 성질은 [[string-of-symbols|기호열]]의 번호로 인용한다. 정수는 실수이고 정수끼리의 계산과 순서는 실수로 보아도 같다([[real-number-arithmetic]]의 (K7), [[order-properties-of-reals]]의 (10)). 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이고, $0$ 이상인 정수 $k$에서 $d^k$는 자연수이다([[power-of-a-real-number|실수의 거듭제곱]]의 (7)). 정수 지수의 계산 $d^{j+k} = d^j d^k$, $d^{j-k} = d^j d^{-k}$와 $d^j > 0$은 [[real-power|양수의 실수 거듭제곱]]의 (1), (2), (4)이다. 자연수 $N$에 대하여 $i$에 $i - 1$을 대응시키는 함수 $\{1, \dots, N\} \to \{0, \dots, N-1\}$은 전단사이므로 $\{0, \dots, N-1\}$은 원소를 $N$개 갖는다.

**$\beta$가 있다는 것.** $B$와 $\{0, \dots, d-1\}$은 둘 다 원소를 $d$개 가지므로 [[finite-set]]의 (F5)에 의해 전단사 $\beta : B \to \{0, \dots, d-1\}$이 있다. 이하 $\beta$를 하나 정하고 $\operatorname{dval}_\beta$를 $\operatorname{dval}$로 줄여 쓴다.

**(1)의 (i).** $v$의 길이에 대한 귀납법으로 보인다. $v = \varepsilon$이면 양변이 $\operatorname{dval}(u)$이다. $v = v' \frown \langle b \rangle$이고 $\operatorname{len}(v') = k$이면, 귀납 가정에 의해
$$
\begin{aligned}
&\operatorname{dval}(u \frown v) \\
&= d \cdot \operatorname{dval}(u \frown v') + \beta(b) \\
&= d\bigl(d^k \operatorname{dval}(u) + \operatorname{dval}(v')\bigr) + \beta(b) \\
&= d^{k+1} \operatorname{dval}(u) + \operatorname{dval}(v)
\end{aligned}
$$
이다.

**(1)의 (ii).** 길이가 $n$인 $B$ 위의 기호열 전체의 집합을 $S_n$이라 하자. 먼저 $s \in S_n$이면 $0 \le \operatorname{dval}(s) \le d^n - 1$이고, $\operatorname{dval}$이 $S_n$ 위에서 단사임을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 $S_0 = \{\varepsilon\}$이고 $\operatorname{dval}(\varepsilon) = 0 = d^0 - 1$이다. $n$에서 성립한다고 하고 $s \in S_{n+1}$이라 하자. 기호열의 (4)의 (i)에 의해 $s = s' \frown \langle b \rangle$이고 $s' \in S_n$이다. $0 \le \operatorname{dval}(s') \le d^n - 1$이고 $0 \le \beta(b) \le d - 1$이므로
$$
\begin{aligned}
0 &\le d \cdot \operatorname{dval}(s') + \beta(b) \\
&\le d(d^n - 1) + d - 1 \\
&= d^{n+1} - 1
\end{aligned}
$$
이고, 가운데가 $\operatorname{dval}(s)$이다. $t = t' \frown \langle b' \rangle \in S_{n+1}$이고 $\operatorname{dval}(s) = \operatorname{dval}(t)$이면 $d \cdot \operatorname{dval}(s') + \beta(b) = d \cdot \operatorname{dval}(t') + \beta(b')$이고 $\beta(b)$, $\beta(b')$은 $0$ 이상 $d$ 미만이다. [[division-theorem|나눗셈 정리]]의 유일성에 의해 $\operatorname{dval}(s') = \operatorname{dval}(t')$이고 $\beta(b) = \beta(b')$이다. 귀납 가정과 $\beta$의 단사에 의해 $s' = t'$, $b = b'$이므로 $s = t$이다.

[[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (1)의 (i)에 의해 $|S_n| = d^n$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 상 $\operatorname{dval}(S_n)$은 원소를 $d^n$개 갖고, 원소가 $d^n$개인 $\{0, \dots, d^n - 1\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 둘은 같다. 따라서 전단사이다.

**(1)의 (iii).** $u' = v|_m$, $D = d^{\,n-m}$으로 두면 $v = u' \frown w$이고 $\operatorname{len}(w) = n - m$인 $w$가 있다. (i)에 의해
$$
\operatorname{dval}(v) = D \cdot \operatorname{dval}(u') + \operatorname{dval}(w)
$$
이고, (ii)에 의해 $0 \le \operatorname{dval}(w) < D$이다. 곧 $\operatorname{dval}(v)$를 자연수 $D$로 나눈 몫은 $\operatorname{dval}(u')$이다. 기호열의 (5)의 (i)에 의해 $u$가 $v$의 앞부분인 것은 정확히 $u = u'$일 때이고, 두 기호열의 길이가 모두 $m$이므로 (ii)에 의해 정확히 $\operatorname{dval}(u) = \operatorname{dval}(u')$일 때, 곧 $\operatorname{dval}(u)$가 그 몫일 때이다. 정수 $q$가 $\operatorname{dval}(v)$를 $D$로 나눈 몫인 것은 정확히 $0 \le \operatorname{dval}(v) - Dq < D$일 때(나눗셈 정리), 곧 $Dq \le \operatorname{dval}(v) < D(q+1)$일 때이므로 (iii)이 성립한다.

**(2)의 (i).** $|A|$에 대한 귀납법으로 보인다. $|A| = 1$이면 뚜렷하다. $|A| = m + 1$($m \ge 1$)이라 하고, 원소가 $m$개인 집합에서는 성립한다고 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\sum_{a \in A} \ell(a) < N$인 자연수 $N$이 있고, 값이 모두 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)의 (iii)과 (5)의 (iii)에 의해 모든 $a$에서 $\ell(a) \le N$이다. 따라서 정수의 집합 $\{\ell(a) : a \in A\}$는 공집합이 아니고 위로 유계이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소를 갖고, 그 값을 $\ell(b)$로 갖는 $b \in A$가 있다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A - \{b\}$는 원소가 $m$개이므로 귀납 가정에 의해 조건에 맞게 $a_1, \dots, a_m$으로 늘어놓을 수 있다. $a_{m+1} = b$로 두면 같은 항목의 (a)에 의해 $A$의 원소를 빠짐없이 한 번씩 늘어놓은 것이고, $\ell(b)$가 최대이므로 조건에 맞는다.

**(2)의 (ii).** $1 \le i \le m$이라 하자. $j < i$이면 $\ell_i - \ell_j \ge 0$이므로 $s_i$는 $0$ 이상인 정수들의 합이고 $0$ 이상인 정수이다($i = 1$이면 빈 합 $0$이다). 유한집합 위의 합의 정의에 의해 $\sum_{a \in A} d^{-\ell(a)} = \sum_{j=1}^{m} d^{-\ell_j}$이고 항이 모두 양수이므로
$$
\begin{aligned}
s_i + 1 &= \sum_{j=1}^{i} d^{\,\ell_i - \ell_j} \\
&= d^{\,\ell_i} \sum_{j=1}^{i} d^{-\ell_j} \\
&\le d^{\,\ell_i} \sum_{j=1}^{m} d^{-\ell_j} \le d^{\,\ell_i}
\end{aligned}
$$
이다. 따라서 $s_i \in \{0, \dots, d^{\,\ell_i} - 1\}$이고, (1)의 (ii)에 의해 길이가 $\ell_i$이고 자릿값이 $s_i$인 기호열 $c(a_i)$가 정확히 하나 있다. 이로써 $\operatorname{len}(c(a)) = \ell(a)$인 글자 부호 $c : A \to B^*$가 정해진다.

$1 \le i < j \le m$이라 하자. 항이 모두 양수이고 $i \le j - 1$이므로
$$
\begin{aligned}
s_j &= \sum_{k=1}^{j-1} d^{\,\ell_j - \ell_k} \\
&\ge \sum_{k=1}^{i} d^{\,\ell_j - \ell_k} \\
&= d^{\,\ell_j - \ell_i} \sum_{k=1}^{i} d^{\,\ell_i - \ell_k} \\
&= d^{\,\ell_j - \ell_i} (s_i + 1)
\end{aligned}
$$
이다. 곧 $\operatorname{dval}(c(a_j)) \ge d^{\,\ell_j - \ell_i} \bigl(\operatorname{dval}(c(a_i)) + 1\bigr)$이므로 (1)의 (iii)에 의해 $c(a_i)$는 $c(a_j)$의 앞부분이 아니다.

$c$가 접두 부호임을 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 (2)의 (iv)로 보인다. $i \ne j$이고 $\ell_i \le \ell_j$라 하자. $i < j$이면 방금 보인 대로 $c(a_i)$는 $c(a_j)$의 앞부분이 아니다. $j < i$이면 늘어놓은 순서에서 $\ell_j \le \ell_i$이므로 $\ell_i = \ell_j$이다. 이때 $c(a_i)$가 $c(a_j)$의 앞부분이면 길이가 같으므로 기호열의 (5)의 (i)에 의해 $c(a_i) = c(a_j)$이고, $c(a_j)$가 $c(a_i)$의 앞부분이 되어 $j < i$에 대해 방금 보인 것에 어긋난다. 따라서 $c$는 접두 부호이다.

**(3).** (i)의 충분성은 (2)이고, 필요성은 크래프트–맥밀런 부등식의 (2)의 (ii)이다. (ii)를 보이자. 일의 복호 가능한 $c$가 있으면 크래프트–맥밀런 부등식의 (3)의 (ii)에 의해 합이 $1$ 이하이고, 접두 부호와 일의 복호 가능성의 (3)의 (i)에 의해 모든 $a$에서 $\ell(a) \ge 1$이다. 거꾸로 두 조건이 성립하면 (2)의 접두 부호 $c$는 부호어가 모두 $\varepsilon$이 아니므로 같은 항목의 (3)의 (ii)에 의해 일의 복호 가능하다.

**(4).** $\ell(a) = \operatorname{len}(c(a))$로 두면 크래프트–맥밀런 부등식의 (3)의 (ii)에 의해 $\sum_{a \in A} d^{-\ell(a)} \le 1$이므로 (2)를 쓰면 된다.
:::

## 예시와 반례

예시에서 기호열 $\langle 0, 1, 1 \rangle$을 $011$처럼 줄여 쓰고, $\beta$는 숫자를 그대로 읽는 함수 $\beta(b) = b$입니다.

:::example[이진 부호 알파벳에서 길이 1, 2, 3, 3]
$B = \{0, 1\}$이고 길이가 $1, 2, 3, 3$이면 합은 $\frac{1}{2} + \frac{1}{4} + \frac{1}{8} + \frac{1}{8} = 1$입니다. (2)의 (ii)의 수는
$$
\begin{gathered}
s_1 = 0, \quad s_2 = 2^{2-1} = 2, \\
s_3 = 2^{3-1} + 2^{3-2} = 6, \\
s_4 = 2^{3-1} + 2^{3-2} + 2^{3-3} = 7
\end{gathered}
$$
입니다. 길이에 맞추어 이진법으로 적으면 부호어는 $0$, $10$, $110$, $111$입니다.
:::

:::example[글자가 셋인 부호 알파벳에서 길이 1, 1, 2, 2]
$B = \{0, 1, 2\}$이고 길이가 $1, 1, 2, 2$이면 합은 $\frac{8}{9}$입니다. $s_1 = 0$, $s_2 = 3^0 = 1$, $s_3 = 3 + 3 = 6$, $s_4 = 3 + 3 + 1 = 7$이고, $6 = 2 \cdot 3 + 0$, $7 = 2 \cdot 3 + 1$이므로 부호어는 $0$, $1$, $20$, $21$입니다. $\operatorname{dval}(22) = 8$은 쓰이지 않고 남습니다.
:::

:::example[일의 복호 가능한 글자 부호를 접두 부호로 바꾸기]
부호어가 $0$, $01$인 글자 부호는 일의 복호 가능하지만 접두 부호가 아닙니다([[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 첫째 반례). 길이 $1, 2$에서 $s_1 = 0$, $s_2 = 2$이므로 부호어가 $0$, $10$인 접두 부호가 같은 길이를 갖습니다.
:::

:::counterexample[합이 1 을 넘으면 자리가 모자란다: 길이 1, 1, 2]
$B = \{0, 1\}$이고 길이가 $1, 1, 2$이면 합은 $\frac{5}{4}$입니다. $s_1 = 0$, $s_2 = 1$이고 $s_3 = 2 + 2 = 4$인데, 길이가 $2$인 기호열의 자릿값은 $3$ 이하이므로 셋째 부호어를 놓을 자리가 없습니다. (3)의 (i)에 의해 다른 방법으로도 이 길이의 접두 부호는 만들 수 없습니다.
:::

## 확인 질문

:::check[(2)의 (ii)에서 길이가 커지는 순서로 늘어놓지 않으면 어디가 깨지는가?]
$s_i$가 정수라는 것부터 깨질 수 있습니다. $B = \{0, 1\}$에서 길이를 $2, 1$의 순서로 놓으면 $s_2 = 2^{1-2} = \frac{1}{2}$입니다. 짧은 부호어를 나중에 놓으려면 이미 놓은 긴 부호어들이 차지한 자리를 피해야 하는데, 왼쪽에 붙여 놓은 끝이 짧은 부호어의 자리와 맞지 않습니다.
:::

:::check[자릿값을 쓰지 않고, 길이가 작은 것부터 부호어를 하나씩 고르면서 "고를 것이 늘 남아 있다"를 셈으로 보일 수 있는가?]
그렇습니다. $a_1, \dots, a_{i-1}$의 부호어를 서로 앞부분이 아니게 골랐다고 합시다. 길이가 $\ell_i$인 기호열 가운데 이미 고른 부호어로 시작하는 것은 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (1)에 의해 $\sum_{j=1}^{i-1} d^{\,\ell_i - \ell_j} = s_i$개이고, $s_i + 1 \le d^{\,\ell_i}$이므로 하나 이상 남습니다. 남은 것 하나를 $c(a_i)$로 하면 됩니다. 그 길이가 앞의 것들 이상이므로, 이것이 앞의 부호어의 앞부분이 되는 일도 없습니다. (2)의 (ii)는 고르는 대신 부호어를 식으로 정한 것입니다.
:::

:::check[$\ell(a) = 0$인 글자가 있으면 (2)의 가정은 무엇을 뜻하는가?]
그 글자의 항이 $d^0 = 1$이고 다른 항은 모두 양수이므로, 합이 $1$ 이하이려면 $|A| = 1$이어야 합니다. 이때 (2)가 주는 접두 부호는 부호어가 $\varepsilon$ 하나인 것이고 일의 복호 가능하지 않습니다. 그래서 (3)의 (ii)에는 $\ell(a) \ge 1$이라는 조건이 따로 있습니다.
:::
