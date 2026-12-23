---
title: 크래프트–맥밀런 부등식
title_en: Kraft–McMillan Inequality
aliases: [크래프트 부등식, 맥밀런 부등식, 크래프트 합, Kraft inequality, McMillan's theorem, Kraft sum]
kind: theorem
proof: full
field: information-theory
msc: ["94A45"]
level: undergrad
summary: 글자가 d 개인 부호 알파벳 위의 글자 부호 c 의 크래프트 합은 부호어의 길이마다 d 의 (−길이)제곱을 더한 수이다. c 가 접두 부호이거나 일의 복호 가능하면 이 합은 1 이하이다. 접두 부호에서는 길이 n 인 기호열을 앞부분에 따라 나누어 세고, 일의 복호 가능한 글자 부호에서는 크래프트 합의 r 제곱을 어림한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, order-properties-of-reals, archimedean-property, power-of-a-real-number, bernoulli-inequality, real-power, sum-over-a-finite-set, counting-by-fibres, number-of-functions, string-of-symbols, prefix-codes-and-unique-decodability]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, Lemma 4.2 의 1, 2 와 그 증명, 식 (4.18), (4.19), (4.22), (4.23), p.39"
    checked: original
    note: "출처는 부호 알파벳이 {0, 1} 일 때 접두 부호의 부등식(이 항목의 (2)의 (ii))을 진술한다. 증명은 {0, 1} 의 무한한 열 전체의 집합 위의 베르누이 측도로, 기호열을 앞부분으로 갖는 무한한 열의 집합들이 서로소라는 것에서 얻는다. 이 항목은 무한한 열과 측도 대신 길이 n 인 기호열을 센다. 앞부분이 다르면 서로소라는 핵심은 같다."
  - ref: infotheo-rocq-formalization
    loc: "정의 kraft_cond, information_theory/kraft.v:477–479; 정의 suffixes 와 보조정리 card_suffixes, disjoint_suffixes, prefix_implies_kraft_cond, information_theory/kraft.v:515–588"
    checked: original
    note: "(2)의 증명과 같은 방법이다. 출처의 suffixes 가 가장 긴 부호어의 길이와 같은 길이의 기호열 가운데 정해진 부호어를 앞부분으로 갖는 것의 집합이고, card_suffixes 와 disjoint_suffixes 가 이 항목의 (1)의 (ii), (iii)에 해당한다. 이 항목은 n 이 가장 긴 길이보다 커도 된다고 두고, 어느 부호어도 앞부분으로 갖지 않는 기호열의 개수를 (2)의 (i)에 더했다."
  - ref: mathlib4-information-theory
    loc: "KraftMcMillan.lean:15–36 의 머리 주석; 보조정리 concatFn_length_mem_Icc 와 kraft_mcmillan_inequality_aux, KraftMcMillan.lean:77–137; 정리 IsUniquelyDecodable.finsetSum_one_div_card_pow_length_le_one, KraftMcMillan.lean:141–160"
    checked: original
    note: "(3)의 증명과 같은 방법이다. 출처는 부호어의 유한집합 S 에 대하여 크래프트 합의 r 제곱이 r 과 가장 긴 길이의 곱 이하임을 보이고(이 항목의 (3)의 (i)), 크래프트 합이 1 보다 크면 r/K^r 이 0 으로 간다는 극한으로 어긋남을 얻는다. 이 항목은 극한 대신 베르누이 부등식을 쓴다."
  - ref: afp-source-coding-theorem
    loc: "보조정리 𝒦_power, Source_Coding_Theorem.thy:197–218; 보조정리 bound_len_concat, Source_Coding_Theorem.thy:220–222; 보조정리 𝒦_power_bound 와 정리 McMillan, Source_Coding_Theorem.thy:354–372"
    checked: original
    note: "𝒦_power 가 이 항목의 증명에서 크래프트 합의 r 제곱을 길이 r 인 기호열에 대한 합으로 쓰는 식이며, r 에 대한 귀납법으로 보이는 것도 같다. 출처는 r 에 대한 귀납에서 글자를 맨 앞에 더하고 이 항목은 맨 끝에 더한다. 마지막 단계는 k 의 k 제곱근과 가장 긴 길이의 k 제곱근의 곱이 1 로 간다는 극한이다."
  - ref: foldes-mcmillan-theorem
    loc: "p.1–3, 특히 p.3 의 식 (7) 뒤의 K(C)^k ≤ mk − k + 1 ≤ mk"
    checked: original
    note: "출처는 (3)의 부등식을 교환되지 않는 부정원의 다항식의 값을 견주는 꼴로 다시 쓰고, 길이의 범위가 k 이상 mk 이하라는 것에서 'mk − k + 1' 을 얻는다. 이 항목은 1 이상 rL 이하로 넉넉히 센다. 출처는 나아가 같은 알파벳 위의 두 uniquely decipherable code 에서 한쪽의 기호열이 모두 다른 쪽의 기호열을 이어 붙인 것이면 한쪽의 크래프트 합이 다른 쪽보다 크지 않다는 것을 보이며, 이 항목은 그것을 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호 $c : A \to B^*$, 부호어 $c(a)$, 이어 붙인 부호화 $c^*$, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이다. 기호열과 길이 $\operatorname{len}$, 이어 붙이기 $\frown$, 앞부분은 [[string-of-symbols|기호열]]의 것이고, 길이가 $n$인 $B$ 위의 기호열 전체의 집합 $B^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 유한집합 위의 합 $\sum_{a \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 거듭제곱 $d^k$($k$는 $0$ 이상인 정수)는 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 음의 정수 지수의 $d^{-k} = (d^k)^{-1}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

$A$, $B$는 공집합이 아닌 유한집합이고 $d = |B|$이다. $d \ge 1$이고, $d = 1$이어도 된다.

**크래프트 합.** 글자 부호 $c : A \to B^*$에 대하여
$$
\operatorname{Kr}(c) = \sum_{a \in A} d^{-\operatorname{len}(c(a))}
$$
를 $c$의 **크래프트 합**(Kraft sum)이라 한다. $A$가 공집합이 아니고 항이 모두 양수이므로 $\operatorname{Kr}(c) > 0$이다.

$0$ 이상인 정수 $n$과 $\operatorname{len}(u) \le n$인 $u \in B^*$에 대하여, 길이가 $n$인 $B$ 위의 기호열 가운데 $u$를 앞부분으로 갖는 것 전체의 집합을 $\operatorname{Ext}_n(u)$로 쓴다.

다음이 성립한다.

1. (앞부분이 정해진 기호열의 개수) $n$은 $0$ 이상인 정수이고 $u, v \in B^*$는 길이가 $n$ 이하이다.
   - (i) 길이가 $n$인 $B$ 위의 기호열은 $d^n$개이다.
   - (ii) $|\operatorname{Ext}_n(u)| = d^{\,n - \operatorname{len}(u)} = d^n \, d^{-\operatorname{len}(u)}$이다.
   - (iii) $u$가 $v$의 앞부분이 아니고 $v$가 $u$의 앞부분도 아니면 $\operatorname{Ext}_n(u) \cap \operatorname{Ext}_n(v) = \emptyset$이다.
2. (크래프트 부등식) $c : A \to B^*$가 접두 부호라 하자.
   - (i) $n$이 정수이고 모든 $a \in A$에서 $\operatorname{len}(c(a)) \le n$이면, 길이가 $n$인 $B$ 위의 기호열 가운데 어느 부호어 $c(a)$도 앞부분으로 갖지 않는 것은 $d^n (1 - \operatorname{Kr}(c))$개이다.
   - (ii) $\operatorname{Kr}(c) \le 1$이다.
3. (크래프트–맥밀런 부등식) $c : A \to B^*$가 일의 복호 가능한 글자 부호라 하자.
   - (i) $L$이 자연수이고 모든 $a \in A$에서 $\operatorname{len}(c(a)) \le L$이면, 모든 자연수 $r$에서 $\operatorname{Kr}(c)^r \le rL$이다.
   - (ii) $\operatorname{Kr}(c) \le 1$이다.
:::

:::english
Symbol codes $c : A \to B^*$, codewords, the extension $c^*$, prefix codes and unique decodability are as in the entry on prefix codes and unique decodability. $A$ and $B$ are non-empty finite sets and $d = |B| \ge 1$.

The Kraft sum of a symbol code $c$ is $\operatorname{Kr}(c) = \sum_{a \in A} d^{-\operatorname{len}(c(a))}$; it is positive. For an integer $n \ge 0$ and $u \in B^*$ with $\operatorname{len}(u) \le n$, let $\operatorname{Ext}_n(u)$ be the set of all strings of length $n$ over $B$ that have $u$ as a prefix.

1. Let $u, v \in B^*$ have length at most $n$. (i) There are $d^n$ strings of length $n$ over $B$. (ii) $|\operatorname{Ext}_n(u)| = d^{\,n - \operatorname{len}(u)} = d^n d^{-\operatorname{len}(u)}$. (iii) If neither of $u$, $v$ is a prefix of the other, then $\operatorname{Ext}_n(u)$ and $\operatorname{Ext}_n(v)$ are disjoint.
2. (Kraft's inequality) Let $c$ be a prefix code. (i) If $\operatorname{len}(c(a)) \le n$ for all $a \in A$, then exactly $d^n(1 - \operatorname{Kr}(c))$ strings of length $n$ over $B$ have no codeword $c(a)$ as a prefix. (ii) $\operatorname{Kr}(c) \le 1$.
3. (Kraft–McMillan inequality) Let $c$ be uniquely decodable. (i) If $L$ is a natural number with $\operatorname{len}(c(a)) \le L$ for all $a \in A$, then $\operatorname{Kr}(c)^r \le rL$ for every natural number $r$. (ii) $\operatorname{Kr}(c) \le 1$.
:::

## 직관

짧은 부호어는 비쌉니다. $B = \{0, 1\}$에서 부호어로 $0$을 쓰면 접두 부호에서는 $0$으로 시작하는 기호열을 다른 부호어로 쓸 수 없으므로, 쓸 수 있는 기호열의 절반을 내준 셈입니다. $10$을 쓰면 다시 $4$분의 $1$을 내줍니다. 길이가 $\ell$인 부호어의 값은 $d^{-\ell}$이고, 가진 것은 모두 $1$입니다. 크래프트 부등식은 쓴 값의 합이 가진 것을 넘지 못한다는 말입니다.

접두 부호에서는 이 말이 그대로 증명이 됩니다. 길이 $n$인 기호열 $d^n$개를 놓고 보면 부호어마다 그것으로 시작하는 기호열을 $d^{n - \ell}$개씩 차지하고, 접두 부호라는 조건 때문에 차지한 것들이 서로 겹치지 않습니다.

일의 복호 가능하기만 하면 차지하는 것이 겹칠 수 있습니다. 부호어 $0$과 $01$이 그렇습니다. 그래도 합은 $1$을 넘지 못합니다. 만일 $\operatorname{Kr}(c)$가 $1$보다 크면 $\operatorname{Kr}(c)^r$은 $r$이 커질 때 아주 빨리 커집니다. 그런데 $\operatorname{Kr}(c)^r$은 글자 $r$개짜리 글을 부호로 옮긴 결과마다 값 $d^{-\text{길이}}$을 매겨 모두 더한 것입니다. 옮긴 결과가 서로 다르므로 길이가 $\ell$인 것은 많아야 $d^\ell$개이고, 길이마다 값의 합은 많아야 $1$입니다. 나올 수 있는 길이는 $rL$가지를 넘지 않으므로 합은 $r$에 비례하는 정도로만 커집니다. 둘은 함께 성립할 수 없습니다.

## 증명

:::idea
접두 부호이면 길이 $n$인 기호열을 "어느 부호어로 시작하는가"에 따라 나누어 센다. 일의 복호 가능하면 $\operatorname{Kr}(c)^r$을 길이 $r$인 기호열 $x \in A^*$에 대한 $d^{-\operatorname{len}(c^*(x))}$의 합으로 쓰고, $c^*(x)$의 길이에 따라 묶어 $rL$ 이하임을 보인다. $\operatorname{Kr}(c) > 1$이면 베르누이 부등식으로 어긋난다.
:::

:::proof
기호열의 성질은 [[string-of-symbols|기호열]]의 번호로, 합의 성질은 [[sum-over-a-finite-set|유한집합 위의 합]]의 번호로 인용한다. 접두 부호와 일의 복호 가능성 항목은 "앞 항목"이라 부른다. 정수는 실수이고 정수끼리의 계산과 순서는 실수로 보아도 같다([[real-number-arithmetic]]의 (K7), [[order-properties-of-reals]]의 (10)). $d$는 자연수이므로 양의 실수이다. 정수 지수의 거듭제곱의 계산 $d^{j+k} = d^j d^k$, $d^{j-k} = d^j d^{-k}$와 $d^j > 0$은 [[real-power|양수의 실수 거듭제곱]]의 (1), (2), (4)이다.

**(1)의 (i).** 길이가 $n$인 기호열 전체의 집합 $B^{\{1, \dots, n\}}$의 원소의 개수를 $q(n)$이라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 이 집합은 유한집합이고, (1)에 의해 $q(0) = 1$이다. [[finite-set]]의 (F1)에 의해 $\{1, \dots, n+1\} = \{1, \dots, n\} \cup \{n+1\}$이고 $n + 1 \notin \{1, \dots, n\}$이므로, 함수의 개수의 (2)가 $B^{\{1, \dots, n+1\}}$에서 $B^{\{1, \dots, n\}} \times B$로의 전단사를 준다. 합의 (7)에 의해 $q(n+1) = q(n)\,d$이다. 따라서 [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $q(n) = d^n$이다.

**(1)의 (ii).** $m = \operatorname{len}(u)$라 하자. $w$에 $u \frown w$를 대응시키는 함수 $B^{\{1, \dots, n-m\}} \to \operatorname{Ext}_n(u)$를 생각한다. 기호열의 (3)의 (i)에 의해 $u \frown w$의 길이는 $n$이므로 값이 $\operatorname{Ext}_n(u)$에 든다. $\operatorname{Ext}_n(u)$의 원소는 $u \frown w$ 꼴이고 $\operatorname{len}(w) = n - m$이므로 전사이며, 기호열의 (3)의 (iv)(소거)에 의해 단사이다. (i)에 의해 $|\operatorname{Ext}_n(u)| = d^{n-m} = d^n d^{-m}$이다.

**(1)의 (iii).** $w \in \operatorname{Ext}_n(u) \cap \operatorname{Ext}_n(v)$이면 $u$와 $v$가 둘 다 $w$의 앞부분이므로, 기호열의 (5)의 (iii)에 의해 하나가 다른 하나의 앞부분이다.

**(2)의 (i).** $A \ne \emptyset$이므로 $n \ge 0$이다. $a \ne a'$이면 $c(a)$와 $c(a')$은 어느 쪽도 다른 쪽의 앞부분이 아니므로 (1)의 (iii)에 의해 $\operatorname{Ext}_n(c(a)) \cap \operatorname{Ext}_n(c(a')) = \emptyset$이다. $U$를 어떤 부호어를 앞부분으로 갖는 길이 $n$인 기호열 전체의 집합이라 하자. [[counting-by-fibres|섬유로 나누어 세기]]의 (4)와 (1)의 (ii), 합의 (4)의 (i)에 의해
$$
\begin{aligned}
|U| &= \sum_{a \in A} |\operatorname{Ext}_n(c(a))| \\
&= \sum_{a \in A} d^n d^{-\operatorname{len}(c(a))} \\
&= d^n \operatorname{Kr}(c)
\end{aligned}
$$
이다. 길이가 $n$인 기호열 전체의 집합은 서로소인 $U$와 그 나머지의 합집합이므로, 합의 (5)의 (i)과 (1)의 (i)에 의해 나머지는 $d^n - d^n \operatorname{Kr}(c)$개이다.

**(2)의 (ii).** [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\sum_{a \in A} \operatorname{len}(c(a)) < n$인 자연수 $n$이 있다. 길이는 $0$ 이상이므로 합의 (1)의 (iii)과 (5)의 (iii)에 의해 모든 $a \in A$에서 $\operatorname{len}(c(a)) \le n$이다. (i)의 개수는 $0$ 이상이므로 $0 \le d^n(1 - \operatorname{Kr}(c))$이고, $d^n > 0$이므로 $\operatorname{Kr}(c) \le 1$이다.

**(3)의 (i).** $0$ 이상인 정수 $r$에 대하여 $A_r = A^{\{1, \dots, r\}}$, 곧 길이가 $r$인 $A$ 위의 기호열 전체의 집합으로 두자. 이것은 유한집합이다. 먼저
$$
\operatorname{Kr}(c)^r = \sum_{x \in A_r} d^{-\operatorname{len}(c^*(x))}
$$
를 $r$에 대한 귀납법으로 보인다. $r = 0$이면 $A_0 = \{\varepsilon\}$이고 $c^*(\varepsilon) = \varepsilon$이므로 양변이 $1$이다. $r$에서 성립한다고 하자. 기호열의 (4)의 (i)에 의해 $(x, a)$에 $x \frown \langle a \rangle$를 대응시키는 함수 $A_r \times A \to A_{r+1}$은 전단사이고, $c^*(x \frown \langle a \rangle) = c^*(x) \frown c(a)$의 길이는 $\operatorname{len}(c^*(x)) + \operatorname{len}(c(a))$이다. 합의 (3)과 (8)에 의해
$$
\begin{aligned}
&\sum_{y \in A_{r+1}} d^{-\operatorname{len}(c^*(y))} \\
&\quad = \sum_{(x, a) \in A_r \times A} d^{-\operatorname{len}(c^*(x))} d^{-\operatorname{len}(c(a))} \\
&\quad = \operatorname{Kr}(c)^r \operatorname{Kr}(c) = \operatorname{Kr}(c)^{r+1}
\end{aligned}
$$
이다.

이제 $r$이 자연수라 하자. 앞 항목의 (3)의 (i)에 의해 부호어의 길이는 모두 $1$ 이상이고 가정에 의해 $L$ 이하이므로, 앞 항목의 (1)의 (iv)에 의해 모든 $x \in A_r$에서 $1 \le r \le \operatorname{len}(c^*(x)) \le rL$이다. $J = \{1, \dots, rL\}$로 두고 $j \in J$마다 $A_{r,j} = \{x \in A_r : \operatorname{len}(c^*(x)) = j\}$로 두면, 합의 (6)과 (4)의 (iv)에 의해
$$
\begin{aligned}
\operatorname{Kr}(c)^r &= \sum_{j \in J} \sum_{x \in A_{r,j}} d^{-j} \\
&= \sum_{j \in J} |A_{r,j}|\, d^{-j}
\end{aligned}
$$
이다. $c^*$는 단사이고 $A_{r,j}$의 원소를 길이가 $j$인 $B$ 위의 기호열로 보내므로, (1)의 (i)과 [[number-of-elements-is-unique]]의 3에 의해 $|A_{r,j}| \le d^j$이다. 따라서 오른쪽의 각 항은 $d^j d^{-j} = 1$ 이하이고, 합의 (4)의 (ii), (iv)에 의해 $\operatorname{Kr}(c)^r \le |J| = rL$이다.

**(3)의 (ii).** (2)의 (ii)의 증명에서처럼 모든 $a \in A$에서 $\operatorname{len}(c(a)) \le L$인 자연수 $L$이 있다. $\operatorname{Kr}(c) > 1$이라 하고 $\operatorname{Kr}(c) = 1 + t$, $t > 0$으로 쓰자. $n$이 자연수이면 [[bernoulli-inequality|베르누이 부등식]]에 의해 $\operatorname{Kr}(c)^n \ge 1 + nt > nt > 0$이다. 양변을 제곱하고([[order-properties-of-reals]]의 (7)의 (i)) (i)을 $r = 2n$에 쓰면
$$
n^2 t^2 < \operatorname{Kr}(c)^{2n} \le 2nL
$$
이다. $n$으로 나누면 모든 자연수 $n$에서 $n t^2 < 2L$이다. 그런데 $t^2 > 0$이므로 아르키메데스 성질의 (2)에 의해 $2L < n t^2$인 자연수 $n$이 있어 어긋난다. 따라서 $\operatorname{Kr}(c) \le 1$이다.
:::

## 예시와 반례

예시에서 기호열 $\langle 0, 1, 1 \rangle$을 $011$처럼 줄여 씁니다.

:::example[크래프트 합이 1 인 접두 부호와 1 보다 작은 접두 부호]
$B = \{0, 1\}$입니다. 부호어가 $0$, $10$, $11$인 접두 부호의 크래프트 합은 $\frac{1}{2} + \frac{1}{4} + \frac{1}{4} = 1$입니다. 길이가 $2$인 기호열 $00$, $01$, $10$, $11$은 모두 어떤 부호어로 시작합니다. 부호어가 $00$, $01$, $10$이면 크래프트 합은 $\frac{3}{4}$이고, (2)의 (i)에 의해 길이가 $2$인 기호열 가운데 어느 부호어로도 시작하지 않는 것은 $4\left(1 - \frac{3}{4}\right) = 1$개입니다. 그것은 $11$입니다.
:::

:::example[글자가 셋인 부호 알파벳]
$B = \{0, 1, 2\}$이고 부호어가 $0$, $1$, $20$, $21$인 접두 부호의 크래프트 합은 $\frac{1}{3} + \frac{1}{3} + \frac{1}{9} + \frac{1}{9} = \frac{8}{9}$입니다. 길이가 $2$인 기호열 $9$개 가운데 $9\left(1 - \frac{8}{9}\right) = 1$개, 곧 $22$만 남습니다.
:::

:::example[길이만 보고 불가능을 아는 경우]
$B = \{0, 1\}$에서 네 글자의 부호어의 길이를 $1$, $2$, $2$, $2$로 하는 일의 복호 가능한 글자 부호는 없습니다. 크래프트 합이 $\frac{1}{2} + \frac{3}{4} = \frac{5}{4}$이어서 (3)의 (ii)에 어긋나기 때문입니다. 기호열을 하나하나 골라 보지 않아도 됩니다.
:::

:::counterexample[크래프트 합이 1 이하인데 일의 복호 가능하지 않은 글자 부호: 부호어 0, 00]
$A = \{x, y\}$, $B = \{0, 1\}$이고 $c(x) = 0$, $c(y) = 00$이면 $\operatorname{Kr}(c) = \frac{3}{4}$입니다. 그러나 $c^*(\langle x, x \rangle) = 00 = c^*(\langle y \rangle)$이므로 일의 복호 가능하지 않습니다. 부등식은 길이만 보므로, 성립한다고 해서 그 글자 부호가 좋은 것은 아닙니다.
:::

## 확인 질문

:::check[$B = \{0, 1\}$에서 글자가 다섯 개이고 부호어의 길이가 모두 $2$ 이하인 일의 복호 가능한 글자 부호가 있는가?]
없습니다. 항이 모두 $\frac{1}{4}$ 이상이므로 크래프트 합이 $\frac{5}{4}$ 이상입니다. (3)의 (ii)에 어긋납니다.
:::

:::check[크래프트 합이 $1$인 접두 부호에 새 글자를 하나 더하고, 그 부호어를 충분히 길게 잡아 접두 부호로 만들 수 있는가?]
없습니다. 이미 있는 부호어를 그대로 두면 새 부호어의 길이 $\ell$이 얼마이든 크래프트 합이 $1 + d^{-\ell} > 1$이 되어 (2)의 (ii)에 어긋납니다. $|A| = 1$이고 부호어가 $\varepsilon$인 글자 부호도 크래프트 합이 $1$이고, 실제로 $\varepsilon$은 모든 기호열의 앞부분입니다.
:::

:::check[$d = 1$이면 (3)의 (ii)는 무엇을 말하는가?]
$1$의 거듭제곱은 모두 $1$이므로 $\operatorname{Kr}(c) = |A|$입니다. 그래서 일의 복호 가능하면 $|A| \le 1$, 곧 글자가 하나뿐입니다. [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 (3)의 (v)와 같은 결론입니다.
:::
