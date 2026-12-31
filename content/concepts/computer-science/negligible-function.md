---
title: 무시할 수 있는 함수와 점근적 안전성
title_en: Negligible Functions and Asymptotic Security
aliases: [무시할 만한 함수, 무시할 수 있는 이점, 점근적 안전성, 안전성 매개변수, negligible function, asymptotic security, security parameter]
kind: definition
field: computer-science
msc: ["94A60", "68Q15"]
level: undergrad
summary: 어떤 거듭제곱의 역수보다도 끝내 작아지는 함수를 무시할 수 있는 함수라 하고, 안전성 매개변수가 커질 때의 안전성을 이것으로 정의한다. 다항식 크기의 공격자를 매개변수마다 하나씩 고른 열로 말하는 정의와 같다는 것을 선택 공리 없이 보이고, 구체적인 부등식으로 증명한 정리가 점근적 안전성을 옮긴다는 것과 다항 시간 함수가 다항식 크기의 회로를 갖는다는 것을 증명한다.
requires: [adversary-with-queries, boolean-circuit, polynomial-size-circuits, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, time-and-space-of-a-turing-machine, power-of-a-real-number, real-power, natural-logarithm, laws-of-logarithm, order-properties-of-reals, archimedean-property, well-ordering-principle]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "Definition 5 와 Definition 6, p. 9 와 그 뒤의 문단, p. 10; Definition 34 앞의 문단과 Definition 34, p. 52; 13.3절의 1번, p. 87"
    checked: original
    note: "Definition 5 는 모든 다항식의 역수보다 끝내 크지 않은 함수로 정의하고, 이 항목도 그 뜻이다. Definition 34 앞의 문단에는 함수를 다항식으로 나눈 것이 0 으로 간다고 적혀 있고, p. 87 에는 다항식을 곱한 것이 0 으로 간다고 적혀 있다. Definition 5 와 같은 뜻인 것은 뒤의 것이다. Definition 6 은 다항식마다 무시할 수 있는 함수 하나로 모든 공격자의 이점을 어림하는 꼴이다. p. 10 은 확률이 무시할 수 있는 일은 일어날 때까지의 시도 횟수의 기댓값이 다항식보다 크다고 설명하며, 반례 '값이 0으로 가도 되풀이하면 살아난다'가 이 설명과 이어진다. (4), (5)는 이 항목이 증명한다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "The asymptotic approach, lec_02_computational-security.md:249–281, #negligibledef, #negligible, #asymptotic"
    checked: original
    note: "값이 0 이상인 함수에 대해, 모든 다항식의 역수보다 끝내 작다는 것으로 정의한다. 다항식과 합성해도 무시할 수 있다는 것, 그리고 n 의 거듭제곱을 곱해도 0 으로 간다는 것과 같다는 것이 연습문제이다. (1)의 곱은 #asymptotic 에 증명 없이 식으로 적혀 있다. 출처의 안전성은 공격자마다 무시할 수 있는 함수가 있다는 꼴이고, (3)의 뒤쪽 조건이 이것에 해당한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
공격자와 그 크기, 질문의 횟수, 조언은 [[adversary-with-queries|공격자와 응답자]]의 것이고, 회로와 그 부호 $\langle C \rangle$은 [[boolean-circuit|불 회로]], $\mathsf{FP}$는 [[polynomial-time-function|다항 시간 함수]]의 것이다. $\mathbb{N} = \{1, 2, 3, \dots\}$이고, 수 $C, d \ge 1$로 된 함수 $P(n) = C n^d + C$를 **다항 상한**이라 한다. 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이고 $\log_2 x = \ln x / \ln 2$이다.

**무시할 수 있는 함수.** 함수 $\mu : \mathbb{N} \to \mathbb{R}$가 **무시할 수 있다**(negligible)는 것은 정확히, 모든 $c \in \mathbb{N}$에 대하여 $N \in \mathbb{N}$이 있어 $n \ge N$인 모든 $n$에서 $|\mu(n)| \le n^{-c}$일 때이다.

**시험의 열.** $n \in \mathbb{N}$마다 공격자의 집합 $\mathcal{C}_n$과 함수 $v_n : \mathcal{C}_n \to \mathbb{R}$가 정해져 있고 값이 모두 $0$ 이상이며, 크기가 $0$이고 질문을 하지 않는 공격자가 모든 $\mathcal{C}_n$에 있다고 하자. 이것을 **시험의 열**이라 하고 $(\mathcal{C}_n, v_n)$으로 쓴다. $v_n(\mathcal{A})$는 공격자 $\mathcal{A}$의 이점이나 성공할 확률이고, $n$을 **안전성 매개변수**(security parameter)라 한다.

**점근적 안전성.** 시험의 열 $(\mathcal{C}_n, v_n)$이 **점근적으로 안전하다**(asymptotically secure)는 것은 정확히, 모든 $c \in \mathbb{N}$에 대하여 $N \in \mathbb{N}$이 있어, $n \ge N$이고 $\mathcal{A} \in \mathcal{C}_n$의 크기와 질문의 횟수가 모두 $n^c$ 이하이면 $v_n(\mathcal{A}) \le n^{-c}$일 때이다.

다음이 성립한다.

1. (닫힘) $\mu$, $\nu$가 무시할 수 있으면 $\mu + \nu$도 그렇다. $P$가 다항 상한이면 $n$에서의 값이 $P(n)\mu(n)$인 함수도 그렇다. $N$이 있어 $n \ge N$에서 $|\lambda(n)| \le |\mu(n)|$이면 $\lambda$도 그렇다.
2. (예) $n$에서의 값이 $2^{-n}$인 함수와 $n^{-\log_2 n}$인 함수는 무시할 수 있다. $c_0 \in \mathbb{N}$이면 값이 $n^{-c_0}$인 함수는 무시할 수 없다.
3. (공격자의 열) $(\mathcal{C}_n, v_n)$이 점근적으로 안전한 것은 정확히 다음이 성립할 때이다. $n$마다 $\mathcal{A}_n \in \mathcal{C}_n$을 정한 열로서 그 크기와 질문의 횟수가 모든 $n$에서 어떤 다항 상한 $P(n)$ 이하이면, $n$에서의 값이 $v_n(\mathcal{A}_n)$인 함수는 무시할 수 있다.
4. (안전성 옮기기) $(\mathcal{C}_n, v_n)$과 $(\mathcal{C}_n', v_n')$이 시험의 열이고 $P$가 다항 상한, $\nu$가 값이 $0$ 이상인 무시할 수 있는 함수라 하자. 모든 $n$과, 크기가 $s$이고 질문을 $q$번 하는 모든 $\mathcal{A} \in \mathcal{C}_n'$에 대하여, 크기와 질문의 횟수가 $P(n + s + q)$ 이하이고
   $$
   \begin{aligned}
   v_n'(\mathcal{A}) \le {}&P(n + s + q) \\
   &\cdot \bigl(v_n(\mathcal{B}) + \nu(n)\bigr)
   \end{aligned}
   $$
   인 $\mathcal{B} \in \mathcal{C}_n$이 있다고 하자. $(\mathcal{C}_n, v_n)$이 점근적으로 안전하면 $(\mathcal{C}_n', v_n')$도 그렇다.
5. (다항 시간 함수의 회로) $r \ge 1$이고 $f : (\{0, 1\}^*)^r \to \{0, 1\}^*$가 $\mathsf{FP}$의 원소이며 $f(x_1, \dots, x_r)$의 길이가 $|x_1|, \dots, |x_r|$로만 정해진다고 하자. 다항 상한 $P$가 있어 다음이 성립한다. $n = n_1 + \cdots + n_r$이고, $|x_i| = n_i$일 때의 $f(x_1, \dots, x_r)$의 길이가 $1$ 이상이면, $|x_i| = n_i$인 모든 $x_1, \dots, x_r$에서 입력 $x_1 x_2 \cdots x_r$에 $f(x_1, \dots, x_r)$를 출력하는 크기 $P(n)$ 이하의 회로가 있다.
:::

:::english
Adversaries, their size, number of queries and advice are as in the entry on adversaries with queries; circuits, their codes $\langle C \rangle$, and $\mathsf{FP}$ are as in the corresponding entries. Here $\mathbb{N} = \{1, 2, 3, \dots\}$, and a function $P(n) = C n^d + C$ with integers $C, d \ge 1$ is called a **polynomial bound**. Real powers of positive numbers are as in the corresponding entry, and $\log_2 x = \ln x / \ln 2$.

**Negligible functions.** A function $\mu : \mathbb{N} \to \mathbb{R}$ is **negligible** if and only if for every $c \in \mathbb{N}$ there is $N \in \mathbb{N}$ such that $|\mu(n)| \le n^{-c}$ for all $n \ge N$.

**Sequences of experiments.** Suppose that for each $n \in \mathbb{N}$ a set $\mathcal{C}_n$ of adversaries and a function $v_n : \mathcal{C}_n \to \mathbb{R}$ with nonnegative values are given, and that every $\mathcal{C}_n$ contains an adversary of size $0$ making no queries. This is called a **sequence of experiments**, written $(\mathcal{C}_n, v_n)$. The number $v_n(\mathcal{A})$ is the advantage or the success probability of $\mathcal{A}$, and $n$ is called the **security parameter**.

**Asymptotic security.** A sequence of experiments $(\mathcal{C}_n, v_n)$ is **asymptotically secure** if and only if for every $c \in \mathbb{N}$ there is $N \in \mathbb{N}$ such that $v_n(\mathcal{A}) \le n^{-c}$ whenever $n \ge N$ and $\mathcal{A} \in \mathcal{C}_n$ has size and number of queries both at most $n^c$.

The following hold.

1. (Closure) If $\mu$, $\nu$ are negligible, so is $\mu + \nu$. If $P$ is a polynomial bound, so is the function with value $P(n)\mu(n)$ at $n$. If there is $N$ with $|\lambda(n)| \le |\mu(n)|$ for $n \ge N$, then $\lambda$ is negligible.
2. (Examples) The functions with values $2^{-n}$ and $n^{-\log_2 n}$ at $n$ are negligible. For $c_0 \in \mathbb{N}$ the function with value $n^{-c_0}$ is not.
3. (Sequences of adversaries) $(\mathcal{C}_n, v_n)$ is asymptotically secure if and only if the following holds: for every sequence choosing $\mathcal{A}_n \in \mathcal{C}_n$ for each $n$, whose size and number of queries are at most $P(n)$ for all $n$ for some polynomial bound $P$, the function with value $v_n(\mathcal{A}_n)$ at $n$ is negligible.
4. (Transfer of security) Let $(\mathcal{C}_n, v_n)$ and $(\mathcal{C}_n', v_n')$ be sequences of experiments, $P$ a polynomial bound, and $\nu$ a negligible function with nonnegative values. Suppose that for every $n$ and every $\mathcal{A} \in \mathcal{C}_n'$ of size $s$ making $q$ queries there is $\mathcal{B} \in \mathcal{C}_n$ whose size and number of queries are at most $P(n + s + q)$ and
   $$
   \begin{aligned}
   v_n'(\mathcal{A}) \le {}&P(n + s + q) \\
   &\cdot \bigl(v_n(\mathcal{B}) + \nu(n)\bigr).
   \end{aligned}
   $$
   If $(\mathcal{C}_n, v_n)$ is asymptotically secure, so is $(\mathcal{C}_n', v_n')$.
5. (Circuits for polynomial-time functions) Let $r \ge 1$, let $f : (\{0, 1\}^*)^r \to \{0, 1\}^*$ be in $\mathsf{FP}$, and suppose the length of $f(x_1, \dots, x_r)$ is determined by $|x_1|, \dots, |x_r|$ alone. Then there is a polynomial bound $P$ such that the following holds. If $n = n_1 + \cdots + n_r$ and the length of $f(x_1, \dots, x_r)$ for $|x_i| = n_i$ is at least $1$, then there is a circuit of size at most $P(n)$ which on input $x_1 x_2 \cdots x_r$ outputs $f(x_1, \dots, x_r)$ for all $x_1, \dots, x_r$ with $|x_i| = n_i$.
:::

## 직관

자물쇠를 살 때 "열쇠의 눈금을 하나 늘릴 때마다 도둑이 해 볼 일이 얼마나 느는가"를 묻는다고 합시다. 눈금이 $n$개일 때 도둑이 $n^2$번 해 보고 열 확률이 $1/n^3$이라면, 도둑은 같은 일을 조금 더 되풀이해서 확률을 올릴 수 있습니다. 확률이 $2^{-n}$이라면 $n^2$번이든 $n^{100}$번이든 되풀이해도 $n$이 커지면 소용이 없습니다. 다항식 번 되풀이해도 살아나지 않는 확률이 무시할 수 있는 확률입니다. (1)의 "다항식을 곱해도 무시할 수 있다"가 바로 이 말입니다.

이 강의의 정리는 대부분 "$(s', \varepsilon')$-안전한 재료로 만든 것은 $(s, \varepsilon)$-안전하다"처럼 수를 그대로 적습니다. 수를 적어 두면 열쇠의 길이를 정할 때 바로 쓸 수 있고, 다항식이나 극한을 말하지 않아도 됩니다. 점근적 정의는 그런 부등식 여러 개를 한마디로 줄인 것입니다. (4)가 둘을 잇습니다. 구체적인 부등식의 손실이 $n$, $s$, $q$의 다항식이면, 점근적 안전성은 저절로 옮겨 갑니다.

점근적 정의를 적는 방법은 둘입니다. 하나는 "작은 공격자는 모두 이점이 작다"이고, 다른 하나는 "공격자를 $n$마다 하나씩 고른 열은 모두 이점이 무시할 수 있다"입니다. (3)은 둘이 같다고 말합니다. 둘째에서 첫째로 가려면 나쁜 $n$마다 나쁜 공격자를 하나씩 골라야 하는데, 공격자는 단어로 적을 수 있으므로 "부호가 가장 앞인 것"이라는 규칙으로 고르면 됩니다.

## 성질의 증명

:::proof
**(1)** $c \in \mathbb{N}$이라 하자. $\mu$, $\nu$의 조건을 $c + 1$에서 쓰면, 큰 $n$에서 $|\mu(n) + \nu(n)| \le 2n^{-c-1}$이고 $n \ge 2$이면 이것은 $n^{-c}$ 이하이다. $P(n) = C n^d + C$라 하면 $P(n) \le 2C n^d$이다. $\mu$의 조건을 $c + d + 1$에서 쓰면 큰 $n$에서 $P(n)|\mu(n)| \le 2C n^{-c-1}$이고, $n \ge 2C$이면 $n^{-c}$ 이하이다. 이런 $n$은 [[archimedean-property|아르키메데스 성질]]에 의해 있다. 셋째 주장은 정의에서 바로 나온다.

**(2)** $c, n \in \mathbb{N}$이고 $n \ge 16c^2$이라 하자. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln \sqrt{n} \le \sqrt{n} - 1 < \sqrt{n}$이고 [[laws-of-logarithm|로그의 성질]]의 (4)에 의해 $\ln n = 2 \ln \sqrt{n} < 2\sqrt{n}$이다. $4c \le \sqrt{n}$이고 $\ln 2 > \frac{1}{2}$이므로
$$
\begin{aligned}
c \ln n &< 2c\sqrt{n} \le \tfrac{1}{2}n \\
&< n \ln 2
\end{aligned}
$$
이다. 곧 $\ln(n^c) < \ln(2^n)$이고 $\ln$이 순증가이므로 $n^c < 2^n$, $2^{-n} < n^{-c}$이다.

$n \ge 2^c$이면 $\log_2 n \ge c$이고, $n = 1$이면 두 수가 모두 $1$, $n > 1$이면 [[real-power|양수의 실수 거듭제곱]]의 (6)에 의해 $n^{-\log_2 n} \le n^{-c}$이다. 값이 $n^{-c_0}$인 함수가 무시할 수 있다면 $c = c_0 + 1$에서 큰 모든 $n$이 $n^{-c_0} \le n^{-c_0-1}$, 곧 $n \le 1$을 만족해야 하는데 그렇지 않다.

**(3)** 점근적으로 안전하다고 하고, $\mathcal{A}_n$의 크기와 질문의 횟수가 $P(n) = C n^d + C$ 이하라 하자. $c \in \mathbb{N}$이면 $e = c + d + 1$로 둔다. $n \ge 2C$이면 $P(n) \le 2Cn^d \le n^{d+1} \le n^e$이므로, 안전성의 조건을 $e$에서 쓰면 큰 $n$에서 $v_n(\mathcal{A}_n) \le n^{-e} \le n^{-c}$이다.

거꾸로 공격자의 열에 대한 조건을 가정하고 $c \in \mathbb{N}$이라 하자. 공격자 $\mathcal{A} = (\sigma_0; C_1, \dots, C_{q+1})$에 $\{0, 1, \dots, 7\}$ 위의 단어
$$
\sigma_0\, 7\, \langle C_1 \rangle\, 7\, \langle C_2 \rangle\, 7 \cdots 7\, \langle C_{q+1} \rangle
$$
을 대응시키자. 회로의 부호는 $0$부터 $6$까지의 글자로 되어 있고 [[boolean-circuit|불 회로]]의 (5)의 (i)에 의해 부호가 같은 회로는 같으므로, 이 대응은 단사이다. 단어를 짧은 것부터, 길이가 같으면 처음 다른 자리의 글자가 작은 것부터 늘어놓으면 앞에 오는 단어가 유한개뿐이다. 따라서 공집합이 아닌 공격자의 모임에는 이 단어가 가장 앞인 공격자가 정확히 하나 있다([[well-ordering-principle|정렬 원리]]). $n$마다 $\mathcal{A}_n$을 다음과 같이 정한다. $\mathcal{C}_n$에 크기와 질문의 횟수가 $n^c$ 이하이고 $v_n(\mathcal{A}) > n^{-c}$인 공격자가 있으면 그 가운데 가장 앞의 것, 없으면 $\mathcal{C}_n$에 있는 크기가 $0$이고 질문을 하지 않는 공격자 가운데 가장 앞의 것이다. 크기와 질문의 횟수가 $n^c + 1$ 이하이므로 가정에 의해 $v_n(\mathcal{A}_n)$은 무시할 수 있고, $N$이 있어 $n \ge N$이면 $v_n(\mathcal{A}_n) \le n^{-c}$이다. 이런 $n$에서는 첫째 경우가 일어나지 않았으므로, 크기와 질문의 횟수가 $n^c$ 이하인 모든 $\mathcal{A} \in \mathcal{C}_n$에서 $v_n(\mathcal{A}) \le n^{-c}$이다.

**(4)** $P(n) = C n^d + C$라 하고 $c \in \mathbb{N}$이라 하자. $n \ge 3$이고 $\mathcal{A} \in \mathcal{C}_n'$의 크기 $s$와 질문의 횟수 $q$가 $n^c$ 이하이면 $n + s + q \le 3n^c \le n^{c+1}$이다. $e = (c + 1)d + 1$로 두면 $n \ge 2C$일 때
$$
\begin{aligned}
P(n + s + q) &\le 2C n^{(c+1)d} \\
&\le n^e
\end{aligned}
$$
이다. $g = c + e + 1$로 두자. 가정의 $\mathcal{B}$는 크기와 질문의 횟수가 $n^e \le n^g$ 이하이므로, $(\mathcal{C}_n, v_n)$의 안전성과 $\nu$의 조건을 $g$에서 쓰면 큰 $n$에서 $v_n(\mathcal{B}) \le n^{-g}$이고 $\nu(n) \le n^{-g}$이다. 따라서
$$
\begin{aligned}
v_n'(\mathcal{A}) &\le n^e \cdot 2n^{-g} \\
&= 2n^{-c-1} \le n^{-c}
\end{aligned}
$$
이다. 필요한 $n$의 하한은 $c$, $C$, $d$와 두 조건의 $N$으로만 정해지고 $\mathcal{A}$와는 관계가 없다.

**(5)** $x_1, \dots, x_r, y \in \{0, 1\}^*$에 대하여, $1 \le |y| \le |f(x_1, \dots, x_r)|$이고 $f(x_1, \dots, x_r)$의 $|y|$번째 글자가 $1$이라는 관계를 $R$이라 하자. 그 글자는 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (3)의 (ii)의 $\operatorname{at}(f(x_1, \dots, x_r), y)$이고, 합성과 대입에 관한 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1), (4)에 의해 $R \in \mathsf{P}$이다. [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 (1)에 의해 수 $C_0$, $d_0$이 있어, $|x_i| = n_i$, $|y| = j$일 때 $x_1 \cdots x_r y$를 읽고 $R$을 판정하는 크기 $C_0(n + j)^{d_0} + C_0$ 이하의 회로 $D_j$가 있다.

$f(x_1, \dots, x_r)$의 길이를 $m \ge 1$이라 하자. $1 \le j \le m$에서 $D_j$의 마지막 $j$개의 입력에 상수 $1$을 넣으면 [[boolean-circuit|불 회로]]의 (3)의 (iv)에 의해 게이트가 $2$개 늘어난 회로가 되고, 그 출력은 $f(x_1, \dots, x_r)$의 $j$번째 글자이다. 이 $m$개의 회로를 같은 불 회로 항목의 (3)의 (iii)으로 나란히 놓으면 출력이 $f(x_1, \dots, x_r)$이고 크기는
$$
\begin{aligned}
&m\bigl(C_0(n + m)^{d_0} \\
&\qquad + C_0 + 2\bigr)
\end{aligned}
$$
이하이다. [[polynomial-time-function|다항 시간 함수]]의 (1)에 의해 다항 상한 $P_1$이 있어 $m \le P_1(n)$이다. $P_1(n)$을 $m$에 넣은 값은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)에 의해 $n$의 함수로 다항식으로 유계이고, 따라서 어떤 다항 상한 $P(n)$ 이하이다.
:::

## 예시와 반례

:::example[자물쇠의 눈금을 늘리면]
열쇠가 $\{0, 1\}^n$에서 균등하고, 공격자가 열쇠를 하나 말해 맞히면 이기는 시험을 생각합시다. 이길 확률은 언제나 $2^{-n}$입니다. 질문마다 말한 단어가 열쇠인지 알려 주는 응답자를 앞에 두면, 질문을 $q$번 한 뒤에 이길 확률은 $(q + 1)2^{-n}$ 이하입니다. $q \le n^c$이면 이 값은 $(n^c + 1)2^{-n}$ 이하이고 (1)과 (2)에 의해 무시할 수 있습니다. 따라서 이 시험의 열은 점근적으로 안전합니다. 크기에는 제한이 없어도 됩니다.
:::

:::example[작아 보이는 수와 커 보이는 수]
$n = 2$에서 $n^{-100}$은 $2^{-100}$이고 $2^{-n}$은 $2^{-2}$입니다. 앞의 것이 훨씬 작은데도, 무시할 수 있는 것은 뒤의 함수뿐입니다. 큰 $n$에서는 순서가 뒤집힙니다. $n = 1024$이면 $n^{-100} = 2^{-1000}$이고 $2^{-n} = 2^{-1024}$입니다. 무시할 수 있다는 말은 함수에 관한 것이고, $n$을 하나 정했을 때의 수가 얼마나 작은지는 말해 주지 않습니다.
:::

:::counterexample[값이 0으로 가도 되풀이하면 살아난다]
$\mu(n) = 1/n$은 $0$으로 수렴하지만 무시할 수 없습니다. 한 번에 이길 확률이 $1/n$인 시험을 서로 독립으로 $n$번 되풀이하면 한 번이라도 이길 확률은 $1 - (1 - 1/n)^n$이고, $1 - x \le e^{-x}$이므로 이 값은 $1 - e^{-1} > \frac{1}{2}$ 이상입니다. "이점이 $0$으로 간다"만 요구하는 정의는 다항식 번의 되풀이를 견디지 못합니다.
:::

## 확인 질문

:::check[$n$이 짝수이면 $2^{-n}$, 홀수이면 $n^{-5}$인 함수는 무시할 수 있는가?]
아닙니다. $c = 6$이면 $1$보다 큰 모든 홀수 $n$에서 $n^{-5} > n^{-6}$이므로 어떤 $N$을 잡아도 조건이 깨집니다. 끝내 모든 $n$에서 작아야 합니다.
:::

:::check[구체적인 정리의 결론이 "이점이 $2^{q} \cdot \varepsilon$ 이하"라면 (4)를 쓸 수 있는가?]
그대로는 쓸 수 없습니다. $q$가 $n^c$까지 커질 수 있으므로 $2^q$은 $n + s + q$의 다항 상한으로 막을 수 없습니다. $\varepsilon$이 무시할 수 있어도 $2^{n^c}\varepsilon$은 그렇지 않을 수 있습니다.
:::
