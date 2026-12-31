---
title: 골드라이히–레빈 정리
title_en: The Goldreich–Levin Theorem
aliases: [골드라이히-레빈 정리, 골드라이히–레빈 하드코어 비트, 안쪽 곱 비트, Goldreich-Levin theorem, Goldreich-Levin hard-core bit]
kind: theorem
field: computer-science
msc: ["94A60", "68Q17"]
level: undergrad
summary: 함수 f 의 입력 x 와 같은 길이의 단어 u 를 함께 뽑아 u 는 공개한다. 이때 u 가 고른 자리의 x 의 글자들의 합을 2 로 나눈 나머지를 1/2 + ε 이상의 확률로 맞히는 공격자가 있으면, f 를 ε³/(9n) 보다 큰 확률로 거꾸로 푸는 공격자를 만들 수 있다. 그래서 f 가 일방향이면 이 글자는 하드코어 비트이다. 크기와 확률의 손실을 모두 수로 적는다.
requires: [one-way-function, hard-core-predicate, adversary-with-queries, properties-of-probability, independent-random-variables, variance, variance-of-a-sum, chebyshev-inequality]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "9.4절, Theorem 39, p. 54; Theorem 40, p. 55; 9.5절, Lemma 44, p. 59; Lemma 45, p. 61; 9.6절, p. 62; 10.1절, Theorem 46, p. 63"
    checked: original
    note: "쌍마다 독립인 단어 u_J 와 다수결, 체비쇼프 부등식을 쓰는 뼈대가 같다. Lemma 44 의 알고리즘은 추측 2^t 가지를 모두 해 보고 후보의 목록을 내며, Theorem 39 는 그 목록에서 함숫값이 맞는 것을 고른다. 이 항목은 추측을 하나만 뽑는다. 그래서 성공 확률은 작아지지만 뽑은 단어와 추측이 모두 조언이 되어 회로의 크기를 간단히 셀 수 있다. (4)와 같이 x, r 를 f(x), r 로 보내는 순열의 하드코어 비트로 적은 꼴은 Theorem 46 이다. (2)는 Theorem 40 뒤의 설명에 나오는, 이점이 가장 큰 경우의 이야기이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_11_concrete_pkc.md:363–430 (#HCBthm, #EpsilonAdv)"
    checked: original
    note: "추측을 하나만 뽑는 증명이고, 무작위 알고리즘과 다항식으로 어림한다. 이 항목의 (3)은 좋은 x 의 비율(#EpsilonAdv), 쌍마다 독립인 단어, 체비쇼프 부등식의 단계를 따른다. 출처도 추측할 글자의 개수를 정하고 마지막 확률의 아래 어림을 적으며, 이 항목은 여기에 게이트의 개수를 더하고 상수를 다시 셌다. '셋을 함께 보면 독립이 아니다'와 같은 까닭으로 체르노프 부등식 대신 체비쇼프 부등식을 쓴다는 각주가 391줄에 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
질문 없는 공격자, 거꾸로 푸는 확률, 일방향 함수는 [[one-way-function|일방향 함수]], 하드코어 비트는 [[hard-core-predicate|하드코어 비트]], 크기와 $\oplus$는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $n, m \ge 1$과 $s \ge 0$은 정수이고 $f : \{0, 1\}^n \to \{0, 1\}^m$은 함수이다. $x, u \in \{0, 1\}^n$에 대하여
$$
\langle x, u \rangle = x(1)u(1) \oplus \cdots \oplus x(n)u(n)
$$
으로 둔다. $x(i) = u(i) = 1$인 자리 $i$의 개수가 홀수이면 $1$, 짝수이면 $0$이다. $i$번째 글자만 $1$이고 나머지가 $0$인 길이 $n$인 단어를 $e_i$로 쓴다. 함수 $f' : \{0, 1\}^{2n} \to \{0, 1\}^{m+n}$과 $B : \{0, 1\}^{2n} \to \{0, 1\}$을
$$
f'(xu) = f(x)u, \qquad B(xu) = \langle x, u \rangle
$$
로 정한다. $X$와 $U$는 독립이고 둘 다 $\{0, 1\}^n$ 위의 균등 분포를 따른다. 다음이 성립한다.

1. (계산) $x, u, v \in \{0, 1\}^n$이면 $\langle x, u \oplus v \rangle = \langle x, u \rangle \oplus \langle x, v \rangle$이고 $\langle x, e_i \rangle = x(i)$이다. $B$를 계산하는 크기 $5n - 4$인 회로가 있다.
2. (언제나 맞히는 공격자) 크기가 $s$ 이하인 질문 없는 공격자 $\mathcal{A}$가 확률 $1$로 $\mathcal{A}(f(X)U) = \langle X, U \rangle$이면, $f(X)$를 받아 확률 $1$로 $X$를 내는 크기 $ns$ 이하의 질문 없는 공격자가 있다.
3. (골드라이히–레빈 정리) $0 < \varepsilon \le \frac{1}{2}$이라 하고, $2^t - 1 \ge 2n/\varepsilon^2$인 가장 작은 자연수 $t$에 대하여 $T = 2^t - 1$로 둔다. 그러면
   $$
   T < \frac{4n}{\varepsilon^2} + 1
   $$
   이다. 크기가 $s$ 이하인 질문 없는 공격자 $\mathcal{A}$가
   $$
   \begin{aligned}
   &P\bigl(\mathcal{A}(f(X)U) = \langle X, U \rangle\bigr) \\
   &\quad \ge \frac{1}{2} + \varepsilon
   \end{aligned}
   $$
   을 만족하면, $f(X)$를 받아
   $$
   \frac{\varepsilon^3}{9n}
   $$
   보다 큰 확률로 $X$를 내는 크기 $nT(s + T)$ 이하의 질문 없는 공격자가 있다. 이 공격자가 $f$를 거꾸로 푸는 확률도 $\varepsilon^3/(9n)$보다 크다.
4. (하드코어 비트) $\varepsilon$과 $T$가 (3)과 같다고 하자. $\varepsilon' \le \varepsilon^3/(9n)$이고 $f$가 $(nT(s + T), \varepsilon')$-일방향이면 $B$는 $f'$의 $(s, \varepsilon)$-하드코어 비트이다. $f$가 순열이면 $f'$도 순열이다.
:::

:::english
Adversaries without queries, the probability of inverting and one-way functions are as in "one-way functions", hard-core predicates as in "hard-core predicates", size and $\oplus$ as in "adversaries and responders". Here $n, m \ge 1$ and $s \ge 0$ are integers and $f : \{0, 1\}^n \to \{0, 1\}^m$ is a function. For $x, u \in \{0, 1\}^n$ put
$$
\langle x, u \rangle = x(1)u(1) \oplus \cdots \oplus x(n)u(n).
$$
This is $1$ if the number of places $i$ with $x(i) = u(i) = 1$ is odd and $0$ if it is even. Write $e_i$ for the word of length $n$ whose $i$-th letter is $1$ and whose other letters are $0$. Define $f' : \{0, 1\}^{2n} \to \{0, 1\}^{m+n}$ and $B : \{0, 1\}^{2n} \to \{0, 1\}$ by
$$
f'(xu) = f(x)u, \qquad B(xu) = \langle x, u \rangle.
$$
Let $X$ and $U$ be independent and both uniformly distributed on $\{0, 1\}^n$. The following hold.

1. (Computation) If $x, u, v \in \{0, 1\}^n$, then $\langle x, u \oplus v \rangle = \langle x, u \rangle \oplus \langle x, v \rangle$ and $\langle x, e_i \rangle = x(i)$. There is a circuit of size $5n - 4$ computing $B$.
2. (An adversary that is always right) If an adversary $\mathcal{A}$ without queries of size at most $s$ satisfies $\mathcal{A}(f(X)U) = \langle X, U \rangle$ with probability $1$, then there is an adversary without queries of size at most $ns$ that receives $f(X)$ and outputs $X$ with probability $1$.
3. (Goldreich–Levin theorem) Let $0 < \varepsilon \le \frac{1}{2}$, let $t$ be the least positive integer with $2^t - 1 \ge 2n/\varepsilon^2$, and put $T = 2^t - 1$. Then
   $$
   T < \frac{4n}{\varepsilon^2} + 1.
   $$
   If an adversary $\mathcal{A}$ without queries of size at most $s$ satisfies
   $$
   \begin{aligned}
   &P\bigl(\mathcal{A}(f(X)U) = \langle X, U \rangle\bigr) \\
   &\quad \ge \frac{1}{2} + \varepsilon,
   \end{aligned}
   $$
   then there is an adversary without queries of size at most $nT(s + T)$ that receives $f(X)$ and outputs $X$ with probability greater than
   $$
   \frac{\varepsilon^3}{9n}.
   $$
   The probability that this adversary inverts $f$ is also greater than $\varepsilon^3/(9n)$.
4. (Hard-core predicate) Let $\varepsilon$ and $T$ be as in (3). If $\varepsilon' \le \varepsilon^3/(9n)$ and $f$ is $(nT(s + T), \varepsilon')$-one-way, then $B$ is an $(s, \varepsilon)$-hard-core predicate of $f'$. If $f$ is a permutation, so is $f'$.
:::

## 직관

스무고개를 떠올려 봅시다. 상대는 비밀 단어 $x$를 알고 있고, 우리는 자리의 모임 $u$를 불러 "그 자리들에 있는 $1$의 개수가 홀수인가"를 묻습니다. 상대가 늘 바르게 답하면 자리 하나씩을 불러 $n$번 만에 $x$를 다 알아냅니다. 이것이 (2)입니다.

문제는 상대가 자주 틀릴 때입니다. 여기서 상대는 $\mathcal{A}(y\,\cdot)$이고, 평균해서 $\frac{1}{2}$보다 $\varepsilon$만큼만 더 맞힙니다. 자리 하나만 부르는 물음 $e_i$에서는 늘 틀린 답만 할지도 모릅니다. 그래서 물음을 흩뜨립니다. 고르게 뽑은 $r$에 대하여 $r \oplus e_i$를 묻고, $\langle x, r \rangle$을 더해 $x(i)$를 되찾습니다. $r \oplus e_i$도 고르게 놓이므로 상대가 특별히 약한 물음에 걸리지 않습니다.

그런데 $\langle x, r \rangle$은 어떻게 알까요. 이것도 상대에게 물으면 틀릴 확률이 두 배가 되어 쓸모가 없습니다. 그래서 묻지 않고 **추측**합니다. 물음이 $T$개이면 추측할 글자도 $T$개여서 모두 맞을 확률이 $2^{-T}$로 너무 작아 보입니다. 여기서 이 증명의 묘수가 나옵니다. 단어 $u_1, \dots, u_t$만 고르게 뽑고 그 가운데 몇 개를 더한 것 $2^t - 1$개를 $r$로 씁니다. 그러면 추측은 $t$글자만 하면 되고, 모두 맞을 확률은 $2^{-t}$, 곧 대략 $\varepsilon^2/n$입니다.

이렇게 만든 $T$개의 단어는 서로 독립이 아니지만 쌍마다는 독립입니다. 다수결이 틀릴 확률을 체비쇼프 부등식으로 어림하는 데에는 쌍마다 독립이면 충분합니다.

성공 확률이 $\varepsilon^3/(9n)$으로 줄어드는 것은 대가입니다. $\varepsilon$을 반으로 줄이면 이 수는 $\frac{1}{8}$이 됩니다. (4)를 쓸 때 $f$에 바라는 $\varepsilon'$이 그만큼 작아야 한다는 뜻입니다.

## 증명

:::idea
$x$마다 $\mathcal{A}$가 $u$에 대해 맞히는 비율을 본다. 비율이 $\frac{1}{2} + \frac{\varepsilon}{2}$ 이상인 $x$가 전체의 $\varepsilon$ 이상이다. 그런 $x$에서는 쌍마다 독립인 물음 $T$개의 다수결로 글자마다 $\frac{1}{2n}$ 이하의 확률로만 틀린다. 필요한 $\langle x, u_j \rangle$ $t$개는 추측하고, 뽑은 단어와 추측을 조언으로 고정한다.
:::

:::hint
$q_x \ge \frac{1}{2} + \frac{\varepsilon}{2}$인 $x$의 비율을 $\alpha$라 하자. 나머지에서 $q_x$는 얼마보다 작은가? 전체 평균이 $\frac{1}{2} + \varepsilon$ 이상이라는 것에서 $\alpha$에 관한 부등식을 얻어라.
:::

:::hint
$J \ne J'$이면 한쪽에만 든 번호 $j$가 있다. $u_j$가 아닌 단어를 모두 정해 두었을 때 $u_J$와 $u_{J'}$ 가운데 하나는 정해지고 다른 하나는 고르다.
:::

:::hint
$n$개의 자리에서 다수결이 모두 맞을 확률은 $1 - n \cdot \frac{1}{2n}$ 이상이다.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다. 확률의 합집합의 어림은 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)이다.

**(1)** 글자 $a$, $b$, $c$에서 $a(b \oplus c) = ab \oplus ac$이다. $\oplus$는 두 수의 합을 $2$로 나눈 나머지이므로 차례와 묶는 방법을 바꾸어도 된다. 자리마다 더하면 첫째 등식을 얻는다. $\langle x, e_i \rangle$에서 $0$이 아닐 수 있는 항은 $x(i) \cdot 1$뿐이다. 곱 $x(i)u(i)$는 AND 게이트 하나이고, $n$개의 글자를 차례로 $\oplus$로 더하는 데는 AD (4)의 $n = 1$일 때의 $x \oplus y$ 줄에 의해 $4(n - 1)$개의 게이트로 된다. 모두 $n + 4(n - 1) = 5n - 4$개이다.

**(2)** 모든 $x$와 $u$에서 $P(X = x, U = u) > 0$이므로, 가정에 의해 모든 $x$, $u$에서 $\mathcal{A}(f(x)u) = \langle x, u \rangle$이다. $y$를 받아 $\mathcal{A}(ye_1) \cdots \mathcal{A}(ye_n)$을 내는 공격자를 생각하자. $e_i$는 조언이므로 크기는 $ns$ 이하이다. $y = f(X)$이면 (1)에 의해 $\mathcal{A}(ye_i) = \langle X, e_i \rangle = X(i)$이다.

**(3) 상수.** $n \ge 1$이고 $\varepsilon \le \frac{1}{2}$이므로 $n/\varepsilon^2 \ge 4$이다. $2^1 - 1 = 1 < 2n/\varepsilon^2$이므로 $t \ge 2$이고, $t$가 가장 작으므로 $2^{t-1} - 1 < 2n/\varepsilon^2$이다. 따라서
$$
2^t < \frac{4n}{\varepsilon^2} + 2 \le \frac{9n}{2\varepsilon^2}
$$
이다. 둘째 부등식은 $2 \le \frac{n}{2\varepsilon^2}$에서 나온다. 첫째 부등식에서 $T = 2^t - 1 < 4n/\varepsilon^2 + 1$을 얻는다.

**좋은 $x$.** $x \in \{0, 1\}^n$마다 $q_x = P(\mathcal{A}(f(x)U) = \langle x, U \rangle)$로 두고, $q_x \ge \frac{1}{2} + \frac{\varepsilon}{2}$인 $x$를 좋다고 하자. $X$가 좋을 확률을 $\alpha$라 하자. $X$와 $U$가 독립이므로 $q_x$를 $x$에 대해 평균한 것은 $\frac{1}{2} + \varepsilon$ 이상이다. 좋은 $x$에서 $q_x \le 1$, 아닌 $x$에서 $q_x \le \frac{1}{2} + \frac{\varepsilon}{2}$이므로
$$
\begin{aligned}
\frac{1}{2} + \varepsilon &\le \alpha + (1 - \alpha)\Bigl(\frac{1}{2} + \frac{\varepsilon}{2}\Bigr) \\
&= \frac{1}{2} + \frac{\varepsilon}{2} + \alpha\Bigl(\frac{1}{2} - \frac{\varepsilon}{2}\Bigr)
\end{aligned}
$$
이고, $\alpha\,\frac{1 - \varepsilon}{2} \ge \frac{\varepsilon}{2}$이다. $\varepsilon \le \frac{1}{2}$이므로 $1 - \varepsilon > 0$이고 $\alpha \ge \frac{\varepsilon}{1 - \varepsilon} \ge \varepsilon$이다.

**무작위 공격자.** $\{0, 1\}^n$ 위의 균등 분포를 따르는 $u_1, \dots, u_t$와 $\{0, 1\}$ 위의 균등 분포를 따르는 $\beta_1, \dots, \beta_t$를 서로 독립으로, 또 $X$와도 독립으로 뽑는다. $\{1, \dots, t\}$의 공집합이 아닌 부분집합 $J$마다 $u_J$를 $j \in J$인 $u_j$를 모두 $\oplus$로 더한 것, $\beta_J$를 $j \in J$인 $\beta_j$를 모두 $\oplus$로 더한 것이라 하자. 이런 $J$는 $T = 2^t - 1$개이다. $y$를 받은 공격자는 $1 \le i \le n$마다 $T$개의 글자
$$
w_{i,J} = \mathcal{A}\bigl(y\,(u_J \oplus e_i)\bigr) \oplus \beta_J
$$
를 구하고, 그 가운데 $1$이 $\frac{T+1}{2}$개 이상이면 $i$번째 글자로 $1$을, 아니면 $0$을 낸다. $T$는 홀수이므로, $T$개 가운데 $x(i)$와 같은 것이 $\frac{T}{2}$개보다 많으면 $i$번째 글자는 $x(i)$이다.

**쌍마다 독립.** $J$를 정하고 $j \in J$를 하나 잡으면, $j$가 아닌 번호의 단어들이 무엇이든 $u_j$에 $u_J$를 대응시키는 함수는 $\{0, 1\}^n$의 전단사이므로 $u_J$는 고르다. $J \ne J'$이면 둘 가운데 하나에만 든 번호가 있고, 이름을 바꾸어 $j \in J$, $j \notin J'$이라 해도 된다. $j$가 아닌 번호의 단어들을 정하면 $u_{J'}$은 정해지고 $u_J$는 고르다. 그러므로 모든 $a, b \in \{0, 1\}^n$에서 $P(u_J = a, u_{J'} = b) = 2^{-n} P(u_{J'} = b)$이고, $u_J$와 $u_{J'}$은 독립이다.

**글자 하나.** 좋은 $x$와 $i$를 정하고 $y = f(x)$라 하자. $\mathcal{A}(y(u_J \oplus e_i)) = \langle x, u_J \oplus e_i \rangle$이면 $1$, 아니면 $0$인 확률변수를 $Z_J$라 하자. $u_J \oplus e_i$는 고르므로 $\mathbb{E}(Z_J) = q_x$이고, $Z_J$들은 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 쌍마다 독립이다. $Z_J^2 = Z_J$이므로 [[variance|분산]]의 (2)에 의해 $\operatorname{Var}(Z_J) = q_x - q_x^2 \le \frac{1}{4}$이다. $S = \sum_J Z_J$로 두면 [[variance-of-a-sum|합의 분산]]의 (4)의 (ii)에 의해 $\operatorname{Var}(S) \le \frac{T}{4}$이고 $\mathbb{E}(S) = Tq_x \ge \frac{T}{2} + \frac{T\varepsilon}{2}$이다. $S \le \frac{T}{2}$이면 $|S - \mathbb{E}(S)| \ge \frac{T\varepsilon}{2}$이므로 [[chebyshev-inequality|체비쇼프 부등식]]의 (1)에 의해
$$
\begin{aligned}
P\Bigl(S \le \frac{T}{2}\Bigr) &\le \frac{T}{4} \cdot \frac{4}{T^2\varepsilon^2} \\
&= \frac{1}{T\varepsilon^2} \le \frac{1}{2n}
\end{aligned}
$$
이다. 마지막 부등식은 $T \ge 2n/\varepsilon^2$에서 나온다. $n$개의 자리에 대해 더하면, 모든 $i$에서 $S > \frac{T}{2}$일 확률은 $\frac{1}{2}$ 이상이다. 이 사건을 $G_x$라 하자. $G_x$는 $u_1, \dots, u_t$만으로 정해진다.

**추측.** 모든 $j$에서 $\beta_j = \langle x, u_j \rangle$이면 (1)에 의해 모든 $J$에서 $\beta_J = \langle x, u_J \rangle$이다. 이때 $Z_J = 1$이면
$$
\begin{aligned}
w_{i,J} &= \langle x, u_J \oplus e_i \rangle \oplus \langle x, u_J \rangle \\
&= \langle x, e_i \rangle = x(i)
\end{aligned}
$$
이다. 따라서 $G_x$가 일어나고 추측이 모두 맞으면 출력은 $x$이다. $u_1, \dots, u_t$가 무엇이든 추측이 모두 맞을 조건부 확률은 $2^{-t}$이므로, 좋은 $x$에서 출력이 $x$일 확률은 $\frac{1}{2} \cdot 2^{-t}$ 이상이다. $X$가 좋을 확률은 $\varepsilon$ 이상이므로 출력이 $X$일 확률은 $\frac{\varepsilon}{2} \cdot 2^{-t}$ 이상이고, 위의 $2^t$의 어림에 의해
$$
\frac{\varepsilon}{2} \cdot 2^{-t} > \frac{\varepsilon}{2} \cdot \frac{2\varepsilon^2}{9n} = \frac{\varepsilon^3}{9n}
$$
이다.

**고정하기와 크기.** AD (1)에 의해 $u_1, \dots, u_t, \beta_1, \dots, \beta_t$를 이만한 확률이 나오는 값으로 고정할 수 있다. 고정하면 모든 $u_J \oplus e_i$와 $\beta_J$가 정해진 글자이므로 조언이다. $w_{i,J}$ 하나에는 $\mathcal{A}$의 회로 하나와, $\beta_J = 1$일 때 NOT 게이트 하나가 들어 $s + 1$개 이하이다. $T$개 가운데 $1$이 $\frac{T+1}{2}$개 이상인지는 AD (4)의 마지막 줄에 의해 $T(T - 1)$개 이하로 묻는다. 모두
$$
\begin{aligned}
&n\bigl(T(s + 1) + T(T - 1)\bigr) \\
&\quad = nT(s + T)
\end{aligned}
$$
개 이하이다. 출력이 $X$이면 $f$의 값도 같으므로 거꾸로 푸는 확률도 $\varepsilon^3/(9n)$보다 크다.

**(4)** $B$가 $f'$의 $(s, \varepsilon)$-하드코어 비트가 아니라고 하자. $XU$는 $\{0, 1\}^{2n}$ 위의 균등 분포를 따르므로, 크기가 $s$ 이하이고 (3)의 가정을 만족하는 $\mathcal{A}$가 있다. (3)에 의해 크기가 $nT(s + T)$ 이하이고 $f$를 거꾸로 푸는 확률이 $\varepsilon^3/(9n) \ge \varepsilon'$보다 큰 공격자가 있으므로 $f$는 $(nT(s + T), \varepsilon')$-일방향이 아니다. 순열에 관한 말은 [[one-way-function|일방향 함수]]의 (3)에 있다.
:::

## 예시와 반례

:::example[수로 본 손실]
$n = 100$, $\varepsilon = \frac{1}{10}$이면 $2n/\varepsilon^2 = 20000$입니다. $2^{14} - 1 = 16383 < 20000 \le 2^{15} - 1 = 32767$이므로 $t = 15$, $T = 32767$입니다. 크기 $s$로 $0.6$의 확률로 맞히는 공격자가 있으면, 크기가 $100 \cdot 32767 \cdot (s + 32767)$ 이하이고 $\frac{10^{-3}}{900}$, 곧 백만분의 일보다 큰 확률로 $X$ 전체를 내는 공격자가 있습니다. 고르게 추측해서 $X$를 맞힐 확률 $2^{-100}$보다 훨씬 큽니다.
:::

:::example[세 단어로 물음 일곱 개]
$t = 3$이면 $u_1, u_2, u_3$에서 $u_1$, $u_2$, $u_3$, $u_1 \oplus u_2$, $u_1 \oplus u_3$, $u_2 \oplus u_3$, $u_1 \oplus u_2 \oplus u_3$의 일곱 단어를 얻습니다. $\beta_1 = 1$, $\beta_2 = 0$, $\beta_3 = 1$이라고 추측하면 나머지는 차례로 $1$, $0$, $1$, $0$으로 정해집니다. 추측이 모두 맞을 확률은 $\frac{1}{128}$이 아니라 $\frac{1}{8}$입니다.
:::

:::counterexample[자리를 정해 두면 하드코어 비트가 아닐 수 있다]
$u$를 고르게 뽑지 않고 하나로 정해 두면 정리가 성립하지 않을 수 있습니다. $n \ge 2$이고 $f(x) = x(1)g(x(2) \cdots x(n))$이라 합시다. $g$가 $(s, \varepsilon)$-일방향이면 $f$도 그렇습니다. [[one-way-function|일방향 함수]]의 (3)에서 글자의 차례만 바꾼 것이기 때문입니다. 그런데 $u = e_1$로 정해 두면 $\langle x, e_1 \rangle = x(1)$은 $f(x)$의 첫 글자입니다. 받은 글자를 그대로 내는 크기 $0$인 공격자가 언제나 맞힙니다.
:::

:::counterexample[셋을 함께 보면 독립이 아니다]
$t = 2$이면 $u_1$, $u_2$, $u_1 \oplus u_2$는 쌍마다 독립이지만 서로 독립은 아닙니다. 앞의 둘이 셋째를 정하므로, 세 단어가 모두 $0^n$일 확률은 $2^{-3n}$이 아니라 $2^{-2n}$입니다. 그래서 다수결의 오류를 어림할 때 서로 독립을 요구하는 어림은 쓸 수 없습니다.
:::

## 확인 질문

:::check[$n = 5$, $x = 10110$, $u = 11010$이면 $\langle x, u \rangle$은 얼마인가요?]
두 단어가 모두 $1$인 자리는 첫째와 넷째이고 개수는 $2$, 짝수입니다. 그래서 $\langle x, u \rangle = 0$입니다. $u \oplus e_3 = 11110$으로 바꾸면 셋째 자리가 더해져 $1$이 되고, 두 값의 $\oplus$가 $x(3) = 1$입니다.
:::

:::check[좋은 $x$의 비율이 $\varepsilon$ 이상이라는 것은 얼마나 정확한가요?]
증명은 $\alpha \ge \frac{\varepsilon}{1 - \varepsilon}$까지 보입니다. $\varepsilon = \frac{1}{2}$이면 이 수는 $1$입니다. 이때는 $\mathcal{A}$가 언제나 맞히므로 실제로 모든 $x$에서 $q_x = 1$입니다. $\varepsilon = \frac{1}{4}$이면 $\frac{1}{3}$ 이상이라고 말해 줍니다. 비율이 정확히 $\frac{1}{3}$인 $x$에서 $q_x = 1$이고 나머지에서 $q_x = \frac{5}{8}$이면 평균은 $\frac{1}{3} + \frac{2}{3} \cdot \frac{5}{8} = \frac{3}{4}$입니다. $2^n$은 $3$으로 나누어떨어지지 않으므로 이 값에 꼭 이르지는 못합니다.
:::
