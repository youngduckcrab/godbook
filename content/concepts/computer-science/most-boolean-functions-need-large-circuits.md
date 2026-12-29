---
title: 큰 회로가 필요한 함수
title_en: Most Functions Need Large Circuits
aliases: [회로의 개수, 세기 논법, 회로 크기의 하한, counting argument, circuit lower bound, hard function, Shannon lower bound]
kind: theorem
field: computer-science
msc: ["68Q06", "68Q17", "94C11"]
level: undergrad
proof: full
summary: 크기가 정해진 회로의 개수를 세면, 길이 n 인 단어에 대한 함수 가운데 크기가 2^n/(4n) 이하인 회로로 계산되는 것은 아주 적다. 그래서 대부분의 함수에는 큰 회로가 필요하다. 길이마다 그런 함수를 하나씩 모으면, 어떤 다항식을 잡아도 그 크기의 회로들로는 계산할 수 없는 언어를 얻는다.
requires: [boolean-circuit, formal-language, time-and-space-of-a-turing-machine, number-of-functions, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, double-counting, polynomial-time-binary-arithmetic, prime-power-divisors, prime-number, well-ordering-principle, mathematical-induction]
sources:
  - ref: barak-introduction-tcs
    loc: "lec_04_code_and_data.md:122 (#program-count), 150 (#counting-lb), 814 (#rand-lb-id); lec_11_running_time.md:574 (#nonuniformdef), 984–995 (NANDHARD 와 FINDHARD 연습문제)"
    checked: original
    note: "출처는 NAND 만 쓰는 프로그램을 0 과 1 의 단어로 적어 개수를 어림하고, 충분히 큰 n 에서 2^n/n 의 상수배보다 많은 줄이 필요한 함수가 있다고 증명한다. 대부분의 함수가 그렇다는 것은 연습문제이다. 이 항목은 회로를 단어로 적지 않고 게이트를 하나씩 세며, 상수를 모두 적어 n 이 1 이상인 모든 경우를 다룬다. 큰 회로가 필요한 함수의 진리표를 알고리즘으로 찾는 FINDHARD 연습문제는, (4)에서 어려운 함수를 규칙으로 정하는 것과 같은 발상이다."
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Circuit/Boolean/PPolyHard.lean:40 (PPoly.exists_not_mem)"
    checked: original
    note: "길이마다 어려운 함수를 하나씩 모아 언어를 만드는 (4)의 논법이 있다. 출처는 충분히 큰 길이에서 어려운 함수를 선택 공리로 고르고 하한이 2^n/n 이다(그 하한 자체는 Shannon.lt_complexity 에서 가져온다). 이 항목은 진리표의 단어가 뜻하는 수가 가장 작은 것을 고르고 하한이 2^n/(4n) 이다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "Counting functions versus counting circuits, theory-of-computation-notes.tex:6640–6686"
    checked: original
    note: "게이트 g 개인 회로의 개수를 (3(g+n)^2)^g 이하로 세어 2^{2^n} 과 견주고, g = 2^n/(10n) 일 때의 값을 표로 보인다. 이 항목의 (1)은 상수 게이트와 출력의 번호도 센다. 반례 '입력도 게이트도 하나일 때'는 n 이 작으면 개수를 견주어도 아무것도 나오지 않는 경우가 있다는 6681–6685 줄의 확인과 같은 발상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
회로, 크기, 게이트의 집합 $\mathcal{G}_p$, 함수를 계산한다는 것, 언어의 길이 $n$인 부분을 계산한다는 것은 [[boolean-circuit|불 회로]]의 것이다. 수는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이고, 단어와 언어는 [[formal-language|언어와 언어의 연산]], 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]], $2^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $0^0 = 1$이다.

수 $n$에 대하여 $\{0, 1\}^n$에서 $\{0, 1\}$로 가는 함수 전체의 집합을 $\mathcal{F}_n$이라 하고, 수 $s$에 대하여 크기가 $s$ 이하인 회로가 계산하는 $f \in \mathcal{F}_n$ 전체의 집합을 $\mathcal{F}_n(s)$라 한다. [[number-of-functions|함수의 개수]]의 (3)에 의해 $|\mathcal{F}_n| = 2^{2^n}$이다.

1. (회로의 개수) 모든 수 $n$, $s$에서
   $$
   |\mathcal{F}_n(s)| \le (n + s)\bigl(2(n + s)^2\bigr)^s
   $$
   이다.
2. (대부분의 함수) $n \ge 1$이고 $4ns \le 2^n$이면
   $$
   |\mathcal{F}_n(s)| \le 2^{2^{n-1}}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   |\mathcal{F}_n(s)| \cdot 2^{2^{n-1}} &\le |\mathcal{F}_n|, \\
   |\mathcal{F}_n - \mathcal{F}_n(s)| &\ge 2^{2^n} - 2^{2^{n-1}}
   \end{aligned}
   $$
   이다. 곧 크기가 $s$ 이하인 회로로 계산되는 함수는 전체의 $2^{2^{n-1}}$분의 $1$ 이하이다. "대부분의 함수에 크기가 $s$보다 큰 회로가 필요하다"는 이 뜻으로 쓴다.
3. (어려운 함수) 모든 $n \ge 1$에 대하여, 다음을 만족하는 $f \in \mathcal{F}_n$이 있다. $f$를 계산하는 모든 회로의 크기 $s$는 $4ns > 2^n$을 만족한다.
4. (어려운 언어) 언어 $H \subseteq \{0, 1\}^*$가 있어, 모든 $n \ge 1$에서 $H$의 길이 $n$인 부분을 계산하는 모든 회로의 크기 $s$는 $4ns > 2^n$을 만족한다. 이런 $H$와 수 $C$, $d$에 대하여, $H$의 길이 $n$인 부분을 계산하는 모든 회로의 크기가 $Cn^d + C$보다 큰 $n \ge 1$이 있다.
:::

:::english
Circuits, size, the sets of gates $\mathcal{G}_p$, computing a function and computing the part of a language of length $n$ are as in "Boolean circuits". Numbers are as in "time and space of a Turing machine", words and languages as in "languages and operations on languages", the number of elements $|X|$ as in "the number of elements", and $2^k$ as in "prime powers and their divisors". $0^0 = 1$.

For a number $n$, let $\mathcal{F}_n$ be the set of all functions from $\{0, 1\}^n$ to $\{0, 1\}$, and for a number $s$ let $\mathcal{F}_n(s)$ be the set of all $f \in \mathcal{F}_n$ computed by a circuit of size at most $s$. By (3) of "the number of functions", $|\mathcal{F}_n| = 2^{2^n}$.

1. (The number of circuits) For all numbers $n$, $s$,
   $$
   |\mathcal{F}_n(s)| \le (n + s)\bigl(2(n + s)^2\bigr)^s.
   $$
2. (Most functions) If $n \ge 1$ and $4ns \le 2^n$, then
   $$
   |\mathcal{F}_n(s)| \le 2^{2^{n-1}}.
   $$
   Hence
   $$
   \begin{aligned}
   |\mathcal{F}_n(s)| \cdot 2^{2^{n-1}} &\le |\mathcal{F}_n|, \\
   |\mathcal{F}_n - \mathcal{F}_n(s)| &\ge 2^{2^n} - 2^{2^{n-1}}.
   \end{aligned}
   $$
   That is, the functions computed by circuits of size at most $s$ make up at most one part in $2^{2^{n-1}}$ of all functions. This is what we mean by "most functions need circuits of size larger than $s$".
3. (Hard functions) For every $n \ge 1$ there is $f \in \mathcal{F}_n$ with the following property. The size $s$ of every circuit computing $f$ satisfies $4ns > 2^n$.
4. (A hard language) There is a language $H \subseteq \{0, 1\}^*$ such that for all $n \ge 1$ the size $s$ of every circuit computing the part of $H$ of length $n$ satisfies $4ns > 2^n$. For such $H$ and numbers $C$, $d$, there is $n \ge 1$ such that every circuit computing the part of $H$ of length $n$ has size larger than $Cn^d + C$.
:::

## 직관

열쇠가 백 개뿐인데 자물쇠가 백만 개라면, 열쇠 하나가 자물쇠 하나를 연다고 할 때 거의 모든 자물쇠는 열리지 않습니다. 어느 자물쇠가 열리지 않는지는 하나하나 맞추어 보아야 알지만, 그런 자물쇠가 많다는 것은 세기만 해도 압니다. 여기서 열쇠는 작은 회로이고 자물쇠는 함수입니다. 회로 하나는 함수 하나만 계산합니다.

함수의 개수는 $2^{2^n}$입니다. 길이 $n$인 단어가 $2^n$개이고 단어마다 값을 $0$과 $1$ 가운데 자유롭게 고르기 때문입니다. 회로의 개수는 이보다 훨씬 천천히 늘어납니다. 게이트 하나를 적는 방법은 앞의 번호 둘을 고르는 정도이므로 $2(n + s)^2$가지를 넘지 않고, 이것을 $s$번 곱합니다. $s$가 $2^n$을 $4n$으로 나눈 것보다 크지 않으면 이 곱은 $2^{2^{n-1}}$ 이하입니다. 함수의 개수의 제곱근입니다.

[[boolean-circuit|불 회로]]의 (4)는 모든 함수를 크기 $5 \cdot 2^n - 4$인 회로로 계산할 수 있다고 했습니다. 이 정리는 그 상한이 크게 헤픈 것은 아니라고 말합니다. 대부분의 함수에는 $2^n/(4n)$보다 큰 회로가 필요하므로, 두 수의 비는 $20n$보다 작습니다.

이 증명은 어려운 함수가 많다는 것을 보이지만, 우리가 관심을 두는 어떤 함수가 어렵다는 것은 알려 주지 않습니다. (4)의 언어도 "어려운 함수 가운데 맨 앞의 것"을 길이마다 모은 것이어서, 자연스러운 문제에서 나온 언어가 아닙니다.

## 증명

:::idea
크기를 정확히 $s$로 맞춘 회로를 센다. 게이트마다 고를 수 있는 가짓수가 $2(n + s)^2$ 이하이고 출력의 번호는 $n + s$가지이다. $4ns \le 2^n$이면 이 상한이 $2^{2^{n-1}}$ 이하임을 보인다. $n \ge 8$이면 $4n^2 \le 2^n$이라는 것에서 나오고, $n \le 7$이면 가능한 $s$가 몇 개뿐이어서 값을 넣어 본다. (4)는 길이마다 어려운 함수 가운데 진리표를 수로 읽어 가장 작은 것을 고른다.
:::

:::hint[회로의 크기를 맞추기]
크기가 $s$ 이하인 회로를 크기마다 따로 세어 더할 필요가 있을까요? 불 회로의 (2)를 보세요.
:::

:::hint[두 상한을 견주는 법]
$n + s$를 $N$이라 하면 $N(2N^2)^s$을 $2^{2ns}$과 견주면 됩니다. $4nN = 4n^2 + 4ns$이므로 $4n^2 \le 2^n$일 때 $2nN \le 2^n$입니다. 맨 앞의 $N$을 $(2n^2)^s$으로 바꾸어 보세요.
:::

:::proof
정수의 부등식은 [[prime-number]]의 (Z1)–(Z3)과 [[well-ordering-principle]]의 (Z5)–(Z8), (L1)–(L3)으로 다룬다. 지수법칙은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)이고, 거듭제곱 $2^j$의 대소는 그 (2)이다. 다음 두 가지를 쓴다. $a$, $b$, $k$가 수일 때

- (가) $(ab)^k = a^k b^k$이고, $a \le b$이면 $a^k \le b^k$이다.
- (나) $k \le 2^k$이고, $k \ge 1$이면 $k \le 2^{k-1}$이다. $k \ge 4$이면 $k^2 \le 2^k$이고, $k \ge 8$이면 $4k^2 \le 2^k$이다.

모두 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. (가)는 $a^{k+1} = a^k a$에서 나온다. (나)의 첫 부등식은 $0 \le 2^0$과, $k + 1 \le 2^k + 1 \le 2^k + 2^k = 2^{k+1}$에서 나온다. 둘째는 $1 \le 2^0$과, $k + 1 \le 2k \le 2 \cdot 2^{k-1}$에서 나온다. $k \ge 3$이면 $k^2 \ge 3k \ge 2k + 1$이므로 $(k + 1)^2 = k^2 + 2k + 1 \le 2k^2$이다. 이것과 $4^2 = 16 = 2^4$, $4 \cdot 8^2 = 256 = 2^8$에서 나머지 두 부등식이 나온다.

**(1)** $N = n + s$라 하자. $N = 0$이면 $n = s = 0$이고, 이런 회로는 없으므로 $\mathcal{F}_0(0) = \emptyset$이다. 오른쪽도 $0$이다. $N \ge 1$이라 하자.

$f \in \mathcal{F}_n(s)$이면 [[boolean-circuit|불 회로]]의 (2)에 의해 $f$를 계산하는 크기가 정확히 $s$인 회로가 있다. 입력이 $n$개, 게이트가 $s$개, 출력이 $1$개인 회로는 게이트의 열 $(g_1, \dots, g_s)$와 출력의 번호 $o \in \{1, \dots, N\}$으로 정해진다. $1 \le t \le s$에서 $g_t \in \mathcal{G}_{n+t-1} \subseteq \mathcal{G}_{N-1}$이다. $p = N - 1$이라 하면 $\mathcal{G}_p$의 원소는 상수 게이트 $2$개, NOT 게이트 $p$개, AND 게이트와 OR 게이트 $p^2$개씩이므로
$$
\begin{aligned}
|\mathcal{G}_{N-1}| &= 2 + p + 2p^2 \\
&\le 2(p + 1)^2 = 2N^2
\end{aligned}
$$
이다. $\mathcal{G}_{N-1}$의 원소의 길이 $s$인 열은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $|\mathcal{G}_{N-1}|^s$개이고, (가)에 의해 $(2N^2)^s$개 이하이다. 이 열과 $\{1, \dots, N\}$의 원소의 순서쌍은 [[double-counting|두 가지로 세기]]의 (4)에 의해 $(2N^2)^s N$개 이하이다. 회로를 이루는 순서쌍 전체의 집합은 그 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 원소가 $(2N^2)^s N$개 이하이고, 이 집합에서 회로에 그것이 계산하는 함수를 대응시키는 함수의 상은 $\mathcal{F}_n(s)$를 포함한다. [[image-of-finite-set|유한집합의 상]]의 1과 부분집합의 1에 의해 $|\mathcal{F}_n(s)| \le N(2N^2)^s$이다.

**(2)** $n \ge 1$이고 $4ns \le 2^n$이라 하자. $N = n + s$로 두고 $N(2N^2)^s \le 2^{2^{n-1}}$임을 보이면 (1)에 의해 첫 부등식이 나온다.

*$s = 0$일 때.* 왼쪽은 $n$이고, (나)에 의해 $n \le 2^{n-1} \le 2^{2^{n-1}}$이다.

*$s \ge 1$이고 $n \le 7$일 때.* $4n \le 4ns \le 2^n$이다. $n = 1, 2, 3$이면 $4n = 4, 8, 12$가 $2^n = 2, 4, 8$보다 크므로 이런 경우는 없다. $N(2N^2)^s$은 $s$가 커지면 줄지 않으므로 $4ns \le 2^n$인 가장 큰 $s$에서만 보면 된다.

| $n$ | 가장 큰 $s$ | $N(2N^2)^s$ | $2^{2^{n-1}}$ |
|---|---|---|---|
| $4$ | $1$ | $5 \cdot 50 = 250$ | $2^8 = 256$ |
| $5$ | $1$ | $6 \cdot 72 = 432$ | $2^{16}$ |
| $6$ | $2$ | $8 \cdot 128^2 = 2^{17}$ | $2^{32}$ |
| $7$ | $4$ | $11 \cdot 242^4 < 2^{36}$ | $2^{64}$ |

마지막 줄에서 $11 < 2^4$이고 $242 < 2^8$이다.

*$s \ge 1$이고 $n \ge 8$일 때.* (나)에 의해 $4n^2 \le 2^n$이므로 $4nN = 4n^2 + 4ns \le 2 \cdot 2^n$이고, $2nN \le 2^n$이다. 또 $s \ge 1$이면 $n + s \le (2n^2)^s$이다. $s = 1$이면 $n + 1 \le 2n \le 2n^2$이고, $s$에서 성립하면
$$
\begin{aligned}
(2n^2)^{s+1} &\ge 2(n + s) \\
&\ge n + s + 1
\end{aligned}
$$
이기 때문이다. 따라서 (가)와 지수법칙에 의해
$$
\begin{aligned}
N(2N^2)^s &\le (2n^2)^s (2N^2)^s \\
&= \bigl((2nN)^2\bigr)^s \\
&\le \bigl((2^n)^2\bigr)^s = 2^{2ns}
\end{aligned}
$$
이다. $4ns \le 2^n = 2 \cdot 2^{n-1}$에서 $2ns \le 2^{n-1}$이므로 $2^{2ns} \le 2^{2^{n-1}}$이다.

*나머지 두 부등식.* $2^{n-1} + 2^{n-1} = 2^n$이므로 첫 부등식의 양변에 $2^{2^{n-1}}$을 곱하면 $|\mathcal{F}_n(s)| \cdot 2^{2^{n-1}} \le 2^{2^n} = |\mathcal{F}_n|$이다. 또 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 $|\mathcal{F}_n - \mathcal{F}_n(s)| = 2^{2^n} - |\mathcal{F}_n(s)|$이다.

**(3)** $n \ge 1$이라 하자. $4ns \le 2^n$인 수 $s$는 $0$을 포함하고, $s \le 4ns \le 2^n$이므로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 그 가운데 가장 큰 $s_n$이 있다. $2^{n-1} < 2^n$이므로 (2)에 의해 $|\mathcal{F}_n(s_n)| \le 2^{2^{n-1}} < 2^{2^n} = |\mathcal{F}_n|$이고, $\mathcal{F}_n(s_n)$의 원소가 아닌 $f \in \mathcal{F}_n$이 있다. 이런 $f$를 계산하는 회로의 크기를 $s$라 하면 $s > s_n$이므로 $4ns > 2^n$이다.

**(4)** $n \ge 1$이라 하자. $0 \le i < 2^n$에서 $\operatorname{bin}_n(i)$를 [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iv)의 단어, 곧 $\operatorname{val}(u) = i$인 길이 $n$인 단어 $u$라 하자. $f \in \mathcal{F}_n$에 대하여
$$
\begin{aligned}
T(f) = {}&f(\operatorname{bin}_n(0)) \\
&\cdots f(\operatorname{bin}_n(2^n - 1))
\end{aligned}
$$
을 길이가 $2^n$인 단어라 하고 수 $\operatorname{val}(T(f))$를 생각하자. 같은 항목의 (1)의 (iii)에 의해 길이 $n$인 단어 $u$는 모두 $\operatorname{val}(u) < 2^n$이고 (iv)에 의해 $u = \operatorname{bin}_n(\operatorname{val}(u))$이므로, $T(f)$는 $f$를 정한다. 길이가 같은 두 단어의 $\operatorname{val}$이 같으면 (iv)에 의해 두 단어는 같다. 따라서 $\operatorname{val}(T(f))$가 같은 두 함수는 같다.

(3)의 조건을 만족하는 $f \in \mathcal{F}_n$ 전체의 집합은 공집합이 아니므로, 그 가운데 $\operatorname{val}(T(f))$가 가장 작은 것이 정렬 원리의 3에 의해 있고 위에 의해 하나뿐이다. 이것을 $f_n$이라 하고
$$
\begin{aligned}
H = \{x \in \{0, 1\}^* : {}&|x| \ge 1, \\
&f_{|x|}(x) = 1\}
\end{aligned}
$$
로 둔다. $n \ge 1$에서 $H$의 길이 $n$인 부분을 계산하는 회로는 $f_n$을 계산하는 회로이므로 그 크기 $s$는 $4ns > 2^n$을 만족한다.

이제 $H$가 (4)의 첫 문장의 성질을 갖는 언어이고 $C$, $d$가 수라 하자. $k = C + d + 4$, $n = 2^k$이라 하자. $n \ge 1$이다. $n^d \ge 1$이고 (나)에 의해 $C \le 2^C$이므로 $s \le Cn^d + C$이면
$$
\begin{aligned}
4ns &\le 4n \cdot 2Cn^d \\
&\le 2^3 \cdot 2^C \cdot 2^{k(d+1)} \\
&= 2^{k(d+1) + C + 3}
\end{aligned}
$$
이다. $k \ge 4$이므로 (나)에 의해
$$
\begin{aligned}
&k(d + 1) + C + 3 \\
&\quad \le k(d + 1) + k(C + 3) \\
&\quad = k^2 \le 2^k = n
\end{aligned}
$$
이고, $4ns \le 2^n$이다. 따라서 $H$의 길이 $n$인 부분을 계산하는 회로의 크기는 $Cn^d + C$ 이하일 수 없다.
:::

## 예시와 반례

:::example[게이트가 하나일 때 직접 세기]
$n = 4$, $s = 1$이면 $4ns = 16 = 2^4$이므로 (2)를 쓸 수 있는 가장 큰 $s$입니다. 게이트 하나로 계산되는 함수를 모두 적어 봅시다.

- 게이트 없이 입력을 그대로 내보내는 것이 $4$개
- 상수 함수가 $2$개
- 입력 하나를 뒤집는 것이 $4$개
- 서로 다른 두 입력의 논리곱이 $6$개, 논리합이 $6$개

모두 $22$개입니다. (1)의 상한 $5 \cdot 50 = 250$보다 훨씬 작습니다. 상한은 $1 \wedge 2$와 $2 \wedge 1$처럼 같은 함수를 계산하는 회로를 따로 세고, 게이트를 쓰지 않는 출력도 게이트마다 다시 세기 때문입니다. 함수는 모두 $2^{16} = 65536$개입니다. 그러므로 $65514$개의 함수에는 게이트가 둘 이상 필요합니다.
:::

:::example[입력이 스무 개일 때]
$n = 20$이면 $2^{20} = 1048576$이고 $4n = 80$이므로, (2)는 $s = 13107$까지 성립합니다. 게이트가 $13107$개 이하인 회로로 계산되는 함수는 전체의 $2^{524288}$분의 $1$ 이하입니다. 한편 [[boolean-circuit|불 회로]]의 (4)에 의해 크기 $5 \cdot 2^{20} - 4 = 5242876$이면 어떤 함수라도 계산합니다.
:::

:::counterexample[입력이 모두 1인지 묻는 함수]
입력 $n$개가 모두 $1$인지 묻는 함수는 논리곱을 차례로 적어 크기 $n - 1$인 회로로 계산합니다. $n \ge 8$이면 $4n(n - 1) \le 4n^2 \le 2^n$이므로, 이 함수는 (2)에서 $s = n - 1$일 때의 $\mathcal{F}_n(s)$에 들어갑니다. 큰 회로가 필요한 함수가 아닙니다. (2)는 이런 함수가 드물다는 것이지 없다는 것이 아니므로, 어떤 함수에 큰 회로가 필요하다는 것을 (2)만으로 알 수는 없습니다.
:::

:::counterexample[입력도 게이트도 하나일 때]
$n = 1$이고 $s = 1$이면 $4ns = 4 > 2$입니다. $\{0, 1\}$에서 $\{0, 1\}$로 가는 함수는 상수 함수 둘, 그대로 내보내는 것, 뒤집는 것의 네 개이고, 모두 게이트가 하나 이하인 회로로 계산됩니다. 따라서 $|\mathcal{F}_1(1)| = 4$이고 $2^{2^0} = 2$보다 큽니다.
:::

## 확인 질문

:::check[$n = 10$일 때 (2)를 쓸 수 있는 가장 큰 $s$는 얼마이고, 그때 $\mathcal{F}_n(s)$는 전체의 몇 분의 일 이하인가요?]
$4 \cdot 10 \cdot s \le 1024$에서 $s = 25$입니다($40 \cdot 25 = 1000$, $40 \cdot 26 = 1040$). $2^{n-1} = 512$이므로 $2^{512}$분의 $1$ 이하입니다.
:::

:::check[(4)에서 어려운 함수를 "아무거나 하나씩" 고르지 않고 $\operatorname{val}(T(f))$가 가장 작은 것으로 정한 까닭은 무엇인가요?]
길이마다 집합이 하나씩 있고 거기서 원소를 하나씩 동시에 골라야 합니다. 집합이 무한히 많으므로, 고르는 규칙이 없으면 선택 공리에 기대게 됩니다. 함수마다 수 하나를 붙여 가장 작은 것으로 정하면 $f_n$이 규칙으로 정해지므로 고르는 일이 없습니다.
:::
