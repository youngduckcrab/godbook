---
title: 두 항으로 정하는 점화식
title_en: Recurrences Determined by Two Initial Terms
aliases: [점화식, 이계 선형 점화식, 상수계수 선형 점화식, 점화식의 해 공간, 0부터 번호가 붙은 수열, recurrence relation, second-order linear recurrence, solution space of a recurrence]
kind: theorem
field: combinatorics
msc: ["11B37"]
level: undergrad
summary: 첫 항이나 처음 두 항과 점화식은 0부터 번호가 붙은 수열을 정확히 하나 정한다. 체 F 위의 이계 선형 점화식의 해 전체는 F 위의 2차원 벡터공간이고, 두 해 u, v 가 기저인 것은 u₀v₁ − u₁v₀ ≠ 0 일 때이다.
requires: [set, cartesian-product, function, recursion-theorem, prime-number, well-ordering-principle, group, ring, ring-basic-properties, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, real-number-arithmetic, integral-domain, even-and-odd]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "4.1 Describing Sequences, Definition 4.1.5, source/sec_seq-basics.ptx:399–414; Example 4.1.8, source/sec_seq-basics.ptx:532–582; 4.1 Additional Exercises 의 3번, source/exercises/seq-basics.ptx:84–108; 4.4 Exponential Sequences, Preview Activity, source/sec_seq-exponential.ptx:96–189; 'The Characteristic Root Technique' 소절, source/sec_seq-exponential.ptx:406–424; 4.4 Additional Exercises 의 4번, source/exercises/seq-exponential.ptx:86–95; 4.1 Additional Exercises 의 6번, source/exercises/seq-basics.ptx:144–167; 4.6 Strong Induction, Example 4.6.2, source/sec_seq-strong-induction.ptx:55–88"
    checked: original
    note: "출처 Definition 4.1.5 는 수열의 재귀적 정의를 점화식(앞 항들과의 관계식)과 초기 조건(점화식에 나오는 항의 개수보다 하나 적은 개수의 처음 항들)으로 이루어진 것이라고 정의하고, Example 4.1.8 은 a_n = 2a_{n−1} − a_{n−2}, a_0 = 3, a_1 = 4 로 a_6 을 차례로 계산한다. 이 항목은 그런 정의가 수열을 정확히 하나 정한다는 것을 (1), (2)로 진술하고 재귀 정리로 증명한다. 출처의 수열은 번호가 0 이나 1 부터이고 점화식을 a_n = … a_{n−1} … 꼴로 쓰지만, 이 항목은 번호를 0 부터 두고 n ≥ 0 에서의 x_{n+2} 로 쓴다. 출처 4.1 Additional Exercises 의 3번은 점화식이 같고 초기 조건이 다른 세 수열을 보이고, 4.4 의 Preview Activity 는 a_n = 5a_{n−1} − 6a_{n−2} 에서 초기 조건 (1, 2), (1, 3) 의 해 2^n, 3^n 과 (2, 5) 의 해 2^n + 3^n 을 구하게 한다. 4.4 의 'The Characteristic Root Technique' 소절은 a(−2)^n + b3^n 이 a_n = a_{n−1} + 6a_{n−2} 의 해이고 a, b 를 초기 조건으로 정한다고 적고, 4.4 Additional Exercises 의 4번은 r^n, q^n 이 해이면 c·r^n + d·q^n 도 해임을 증명하게 한다. (4)의 (ii)는 이 4번의 일반형이다. 4.1 Additional Exercises 의 6번은 3·2^n + 7·5^n 이 a_n = 7a_{n−1} − 10a_{n−2} 의 해임을 보이고 이것이 닫힌 공식이 되는 초기 조건을 묻는데(풀이는 a_0 = 10, a_1 = 41), 처음 두 항이 해를 정한다는 (4)의 (i)과 같은 발상이다. 4.6절 Example 4.6.2 는 a_n = 5a_{n−1} − 6a_{n−2}, a_0 = 1, a_1 = 2 의 수열이 2^n 임을 바로 앞 두 경우를 가정하는 귀납법으로 증명하는데, 처음 두 항과 점화식이 같은 두 수열은 같다는 (2)의 유일성과 같은 발상이다. 출처 4.4 Additional Exercises 의 8번의 풀이(source/exercises/seq-exponential.ptx:240)는 a_n = 2a_{n−1} − a_{n−2} 의 'general solution' 을 a_n = a + bn 으로 적고, 9번(source/exercises/seq-exponential.ptx:262–289)은 a_n = 4a_{n−1} − 4a_{n−2} 의 일반해를 구하게 한다. 해 전체를 벡터공간으로 보고 그 차원과 기저를 말하는 (3), (4)의 (iii), (iv)는 출처에 없다(검색어 vector space, dimension, basis, two-dimensional, linear combination — 원본 전체). 기호 Sol_F(c_1, c_0) 는 이 사이트의 표기이다. 반례 '서로 다른 두 해 s 와 2s'는 (4)의 (iii)의 D = 0 인 경우를 보인다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처 요약이 든 주석 처리된 위치를 쓰지 않은 것 확인). 자기 검토에서 경계값에서 틀리거나 근거 없던 일반 문장 5건, 강의 소개의 거짓 문장 1건, 근거 없는 부정 주장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 곱집합과 순서쌍, 함수와 함수의 같음은 [[set|집합]], [[cartesian-product|곱집합]], [[function|함수]]의 것이다. $0$ 이상인 정수 전체의 집합을 $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$으로 쓴다. 집합 $X$에 대하여 함수 $x : \mathbb{Z}_{\ge 0} \to X$의 $n$에서의 값을 $x_n$으로 쓰고, 함수 $x$를 $(x_n)_{n \ge 0}$으로도 쓴다.

1. (첫 항 하나로 정하기) $X$가 집합이고 $a \in X$이며 $g : \mathbb{Z}_{\ge 0} \times X \to X$가 함수이면, 함수 $x : \mathbb{Z}_{\ge 0} \to X$로서 $x_0 = a$이고 $0$ 이상인 모든 정수 $n$에서 $x_{n+1} = g(n, x_n)$인 것이 정확히 하나 있다.
2. (두 항으로 정하기) $X$가 집합이고 $a, b \in X$이며 $g : \mathbb{Z}_{\ge 0} \times (X \times X) \to X$가 함수이면, 함수 $x : \mathbb{Z}_{\ge 0} \to X$로서 $x_0 = a$, $x_1 = b$이고 $0$ 이상인 모든 정수 $n$에서
   $$
   x_{n+2} = g\bigl(n, (x_n, x_{n+1})\bigr)
   $$
   인 것이 정확히 하나 있다. 곧 이런 $x$가 있고, 함수 $y : \mathbb{Z}_{\ge 0} \to X$가 $0$ 이상인 모든 정수 $n$에서 $y_{n+2} = g\bigl(n, (y_n, y_{n+1})\bigr)$를 만족하며 $y_0 = x_0$, $y_1 = x_1$이면 $y = x$이다.
3. ($F$의 수열) $F$가 [[field|체]]라 하자. $F$의 $0$, $1$, 합, 곱, $-\alpha$, $\alpha - \beta$, $0$이 아닌 원소의 역원 $\alpha^{-1}$은 [[ring|환]]과 [[field|체]]의 표기이다. 함수 $a : \mathbb{Z}_{\ge 0} \to F$를 **0부터 번호가 붙은 $F$의 수열**, 줄여 **$F$의 수열**이라 하고, $F$의 수열 전체의 집합을 $F^{\mathbb{Z}_{\ge 0}}$으로 쓴다. 함수의 같음에 의해 두 $F$의 수열 $a$, $b$가 같은 것은 정확히 $0$ 이상인 모든 정수 $n$에서 $a_n = b_n$일 때이다. $a, b \in F^{\mathbb{Z}_{\ge 0}}$와 $\lambda \in F$에 대하여 $a + b$는 $n$에서의 값이 $a_n + b_n$인 $F$의 수열이고, $\lambda a$는 $n$에서의 값이 $\lambda a_n$인 $F$의 수열이다. 이 덧셈과 스칼라배로 $F^{\mathbb{Z}_{\ge 0}}$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 뜻에서 $F$ 위의 벡터공간이다. 그 영벡터는 모든 값이 $0$인 수열이고 이것을 **영수열**(zero sequence)이라 한다. $a$의 덧셈 역원은 $n$에서의 값이 $-a_n$인 수열이다.
4. (이계 선형 점화식) $F$가 체이고 $c_1, c_0 \in F$라 하자. $F$의 수열 $a$가 계수가 $c_1$, $c_0$인 **이계 선형 점화식**(second-order linear recurrence)
   $$
   a_{n+2} = c_1 a_{n+1} + c_0 a_n
   $$
   의 **해**(solution)인 것은 정확히 $0$ 이상인 모든 정수 $n$에서 이 등식이 성립할 때이다. 해 전체의 집합을 $\operatorname{Sol}_F(c_1, c_0)$으로 쓴다. 부분공간, 벡터의 열, 일차종속은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것, 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]]의 것, 차원은 [[dimension-over-a-field|체 위의 차원]]의 것이다.
   - (i) (처음 두 항) 모든 $\alpha, \beta \in F$에 대하여 $a_0 = \alpha$이고 $a_1 = \beta$인 해 $a$가 정확히 하나 있다. 따라서 처음 두 항이 같은 두 해는 같다.
   - (ii) (부분공간) $\operatorname{Sol}_F(c_1, c_0)$은 $F^{\mathbb{Z}_{\ge 0}}$의 부분공간이다. 특히 해의 합과 해의 스칼라배는 해이다.
   - (iii) (기저의 판정) $u$, $v$가 해이고 $D = u_0 v_1 - u_1 v_0$이라 하자. $D \ne 0$이면 길이 $2$인 열 $u, v$는 $\operatorname{Sol}_F(c_1, c_0)$의 기저이고, 해 $a$의 이 기저에 관한 좌표는
     $$
     \begin{aligned}
     \lambda &= D^{-1}(a_0 v_1 - a_1 v_0), \\
     \mu &= D^{-1}(u_0 a_1 - u_1 a_0)
     \end{aligned}
     $$
     이다. 곧 $a = \lambda u + \mu v$이고, $0$ 이상인 모든 정수 $n$에서 $a_n = \lambda u_n + \mu v_n$이다. $D = 0$이면 열 $u, v$는 일차종속이고 $\operatorname{Sol}_F(c_1, c_0)$의 기저가 아니다.
   - (iv) (차원) $s_0 = 1$, $s_1 = 0$인 해 $s$와 $t_0 = 0$, $t_1 = 1$인 해 $t$로 된 열 $s, t$는 $\operatorname{Sol}_F(c_1, c_0)$의 기저이고, 해 $a$의 이 기저에 관한 좌표는 $a_0$, $a_1$이다. 따라서 $\operatorname{Sol}_F(c_1, c_0)$은 $F$ 위에서 $2$차원이다.
:::

:::english
Sets, Cartesian products and ordered pairs, functions and equality of functions are as in the entries on sets, Cartesian products and functions. Write $\mathbb{Z}_{\ge 0} = \{n \in \mathbb{Z} : 0 \le n\}$ for the set of all integers that are at least $0$. For a set $X$ and a function $x : \mathbb{Z}_{\ge 0} \to X$, write $x_n$ for the value of $x$ at $n$, and also write $(x_n)_{n \ge 0}$ for the function $x$.

1. (Determined by one initial term) If $X$ is a set, $a \in X$ and $g : \mathbb{Z}_{\ge 0} \times X \to X$ is a function, then there is exactly one function $x : \mathbb{Z}_{\ge 0} \to X$ with $x_0 = a$ and $x_{n+1} = g(n, x_n)$ for every integer $n \ge 0$.
2. (Determined by two initial terms) If $X$ is a set, $a, b \in X$ and $g : \mathbb{Z}_{\ge 0} \times (X \times X) \to X$ is a function, then there is exactly one function $x : \mathbb{Z}_{\ge 0} \to X$ with $x_0 = a$, $x_1 = b$ and, for every integer $n \ge 0$,
   $$
   x_{n+2} = g\bigl(n, (x_n, x_{n+1})\bigr).
   $$
   That is, such an $x$ exists, and if a function $y : \mathbb{Z}_{\ge 0} \to X$ satisfies $y_{n+2} = g\bigl(n, (y_n, y_{n+1})\bigr)$ for every integer $n \ge 0$ together with $y_0 = x_0$ and $y_1 = x_1$, then $y = x$.
3. (Sequences in $F$) Let $F$ be a field. The elements $0$, $1$, sums, products, $-\alpha$, $\alpha - \beta$ and the inverse $\alpha^{-1}$ of a nonzero element are written as in the entries on rings and fields. A function $a : \mathbb{Z}_{\ge 0} \to F$ is called a **sequence in $F$ indexed from zero**, or briefly a **sequence in $F$**, and the set of all sequences in $F$ is written $F^{\mathbb{Z}_{\ge 0}}$. By equality of functions, two sequences $a$, $b$ in $F$ are equal exactly when $a_n = b_n$ for every integer $n \ge 0$. For $a, b \in F^{\mathbb{Z}_{\ge 0}}$ and $\lambda \in F$, $a + b$ is the sequence in $F$ whose value at $n$ is $a_n + b_n$, and $\lambda a$ is the sequence in $F$ whose value at $n$ is $\lambda a_n$. With this addition and scalar multiplication, $F^{\mathbb{Z}_{\ge 0}}$ is a vector space over $F$ in the sense of vector spaces over a field. Its zero vector is the sequence all of whose values are $0$; it is called the **zero sequence**. The additive inverse of $a$ is the sequence whose value at $n$ is $-a_n$.
4. (Second-order linear recurrences) Let $F$ be a field and $c_1, c_0 \in F$. A sequence $a$ in $F$ is a **solution** of the **second-order linear recurrence** with coefficients $c_1$, $c_0$,
   $$
   a_{n+2} = c_1 a_{n+1} + c_0 a_n,
   $$
   exactly when this equation holds for every integer $n \ge 0$. The set of all solutions is written $\operatorname{Sol}_F(c_1, c_0)$. Subspaces, lists of vectors and linear dependence are as in the entry on span and linear independence over a field, bases and coordinates as in the entry on bases over a field, and dimension as in the entry on dimension over a field.
   - (i) (The first two terms) For all $\alpha, \beta \in F$ there is exactly one solution $a$ with $a_0 = \alpha$ and $a_1 = \beta$. Hence two solutions with the same first two terms are equal.
   - (ii) (Subspace) $\operatorname{Sol}_F(c_1, c_0)$ is a subspace of $F^{\mathbb{Z}_{\ge 0}}$. In particular, sums and scalar multiples of solutions are solutions.
   - (iii) (Criterion for a basis) Let $u$, $v$ be solutions and $D = u_0 v_1 - u_1 v_0$. If $D \ne 0$, then the list $u, v$ of length $2$ is a basis of $\operatorname{Sol}_F(c_1, c_0)$, and the coordinates of a solution $a$ with respect to this basis are
     $$
     \begin{aligned}
     \lambda &= D^{-1}(a_0 v_1 - a_1 v_0), \\
     \mu &= D^{-1}(u_0 a_1 - u_1 a_0).
     \end{aligned}
     $$
     That is, $a = \lambda u + \mu v$, and $a_n = \lambda u_n + \mu v_n$ for every integer $n \ge 0$. If $D = 0$, then the list $u, v$ is linearly dependent and is not a basis of $\operatorname{Sol}_F(c_1, c_0)$.
   - (iv) (Dimension) For the solution $s$ with $s_0 = 1$, $s_1 = 0$ and the solution $t$ with $t_0 = 0$, $t_1 = 1$, the list $s, t$ is a basis of $\operatorname{Sol}_F(c_1, c_0)$, and the coordinates of a solution $a$ with respect to this basis are $a_0$, $a_1$. Hence $\operatorname{Sol}_F(c_1, c_0)$ is $2$-dimensional over $F$.
:::

## 직관

도미노를 한 줄로 세워 두고 첫 두 개를 정해진 방향으로 넘어뜨리면, 그 뒤의 도미노가 어떻게 넘어질지는 바로 앞의 두 도미노가 정합니다. 점화식도 같습니다. 처음 두 항을 정하고 "다음 항은 바로 앞의 두 항으로 계산한다"는 규칙을 주면 모든 항이 차례로 정해집니다. 비유의 "처음 두 개"가 (2)의 $x_0 = a$, $x_1 = b$이고, "앞의 두 도미노가 정한다"가 $x_{n+2} = g(n, (x_n, x_{n+1}))$입니다.

"차례로 정해진다"를 엄밀하게 말한 것이 해석학 입문의 [[recursion-theorem|재귀 정리]]입니다. 그 정리는 번호가 $1$부터이고 바로 앞의 한 항만 쓰는 꼴이므로, (1)은 번호를 하나 옮기고, (2)는 이웃한 두 항을 순서쌍 $(x_n, x_{n+1})$ 하나로 묶어 한 항짜리 재귀로 바꿉니다.

계수가 일정한 선형 점화식에서는 해를 더하거나 상수배해도 해입니다. 그래서 해 전체가 벡터공간을 이루고, 해는 처음 두 항 $a_0$, $a_1$만으로 정해지므로 처음 두 항을 고르는 두 개의 손잡이만큼, 곧 $2$차원입니다. 두 해 $u$, $v$로 모든 해를 나타낼 수 있는지는 처음 두 항만 보고 판정할 수 있는데, 그 판정식이 (4)의 (iii)의 $D = u_0 v_1 - u_1 v_0$입니다.

## 증명

:::idea
(1)은 재귀 정리의 번호를 하나 옮긴 것이고, (2)는 순서쌍 $(x_n, x_{n+1})$을 한 항으로 보아 (1)에 넣은 것이다. (4)는 해가 처음 두 항으로 정해진다는 것과 $2 \times 2$ 연립일차방정식을 손으로 푸는 것으로 끝난다.
:::

:::hint
(2)에서 $z_n = (x_n, x_{n+1})$이라 두면 $z_{n+1}$은 $z_n$과 $n$만으로 계산된다. 이 규칙을 함수 $\mathbb{Z}_{\ge 0} \times (X \times X) \to X \times X$로 적어 보라.
:::

:::hint
(4)의 (iii)에서 $\lambda u + \mu v$와 $a$가 같은 해임을 보이려면 (i)에 의해 처음 두 항만 비교하면 된다.
:::

:::proof
증명에서 쓰는 정수의 성질: 정수의 계산 법칙과 (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서, (Z1)은 [[prime-number|소수]]의 진술에서 받아들인 것이다.

**(1)** [[recursion-theorem|재귀 정리]]에서 $\mathbb{N}$은 양의 정수의 집합이다. 자연수 $j$에 대하여 $j - 1$은 $0$ 이상인 정수이므로((Z1)에 의해 $j \ge 1$이고 (Z7)), 재귀 정리의 (1)에 의해 $(j, t) \in \mathbb{N} \times X$에서의 값이 $g(j - 1, t)$인 함수 $h : \mathbb{N} \times X \to X$가 있다. 재귀 정리에 의해 $y(1) = a$이고 모든 자연수 $j$에서 $y(j + 1) = h(j, y(j))$인 함수 $y : \mathbb{N} \to X$가 있다. $0$ 이상인 정수 $n$에 대하여 $n + 1$은 $0 < 1 \le n + 1$이므로((Z8), (Z7), (Z6)) 자연수이고, 재귀 정리의 (1)에 의해 $n$에서의 값이 $y(n + 1)$인 함수 $x : \mathbb{Z}_{\ge 0} \to X$가 있다. 그러면 $x_0 = y(1) = a$이고, $0$ 이상인 정수 $n$에서
$$
\begin{aligned}
x_{n+1} &= y(n + 2) \\
&= h(n + 1, y(n + 1)) \\
&= g(n, x_n)
\end{aligned}
$$
이다. 유일성: 함수 $x' : \mathbb{Z}_{\ge 0} \to X$도 $x'_0 = a$이고 모든 $n \ge 0$에서 $x'_{n+1} = g(n, x'_n)$이라 하자. 자연수 $j$에서의 값이 $x'_{j-1}$인 함수 $y' : \mathbb{N} \to X$를 두면 $y'(1) = x'_0 = a$이고, 자연수 $j$에서 $y'(j + 1) = x'_j = g(j - 1, x'_{j-1}) = h(j, y'(j))$이다. 재귀 정리의 유일성에 의해 $y' = y$이고, 따라서 $0$ 이상인 모든 정수 $n$에서 $x'_n = y'(n + 1) = y(n + 1) = x_n$이다. 함수의 같음에 의해 $x' = x$이다.

**(2)** $Z = X \times X$라 하자. 순서쌍 $w \in Z$의 첫째 성분을 $w^{(1)}$, 둘째 성분을 $w^{(2)}$로 쓰면 $w = (w^{(1)}, w^{(2)})$이다([[cartesian-product|곱집합]]). 재귀 정리의 (1)에 의해 $(n, w) \in \mathbb{Z}_{\ge 0} \times Z$에서의 값이
$$
G(n, w) = \bigl(w^{(2)}, g(n, w)\bigr)
$$
인 함수 $G : \mathbb{Z}_{\ge 0} \times Z \to Z$가 있다. (1)을 집합 $Z$, 원소 $(a, b)$, 함수 $G$에 쓰면 $z_0 = (a, b)$이고 모든 $n \ge 0$에서 $z_{n+1} = G(n, z_n)$인 함수 $z : \mathbb{Z}_{\ge 0} \to Z$가 정확히 하나 있다. $z_n$의 첫째 성분과 둘째 성분을 $p_n$, $q_n$이라 하면 $z_{n+1} = (q_n, g(n, (p_n, q_n)))$이므로, 순서쌍의 같음에 의해 모든 $n \ge 0$에서
$$
p_{n+1} = q_n, \quad q_{n+1} = g\bigl(n, (p_n, q_n)\bigr)
$$
이다. $n$에서의 값이 $p_n$인 함수 $x : \mathbb{Z}_{\ge 0} \to X$를 두자(재귀 정리의 (1)). $x_0 = p_0 = a$이고 $x_1 = p_1 = q_0 = b$이다. 모든 $n \ge 0$에서 $q_n = p_{n+1} = x_{n+1}$이므로
$$
\begin{aligned}
x_{n+2} &= p_{n+2} = q_{n+1} \\
&= g\bigl(n, (p_n, q_n)\bigr) \\
&= g\bigl(n, (x_n, x_{n+1})\bigr)
\end{aligned}
$$
이다. 유일성: 함수 $y : \mathbb{Z}_{\ge 0} \to X$가 모든 $n \ge 0$에서 $y_{n+2} = g(n, (y_n, y_{n+1}))$를 만족하고 $y_0 = a$, $y_1 = b$라 하자. $n$에서의 값이 $(y_n, y_{n+1})$인 함수 $z' : \mathbb{Z}_{\ge 0} \to Z$를 두면 $z'_0 = (a, b)$이고
$$
\begin{aligned}
z'_{n+1} &= \bigl(y_{n+1}, y_{n+2}\bigr) \\
&= \bigl(y_{n+1}, g(n, (y_n, y_{n+1}))\bigr) \\
&= G(n, z'_n)
\end{aligned}
$$
이다. (1)의 유일성에 의해 $z' = z$이고, 첫째 성분을 비교하면 모든 $n$에서 $y_n = p_n = x_n$이다. 따라서 $y = x$이다. $x$는 $x_0 = a$, $x_1 = b$이므로 진술의 "곧" 이하의 꼴도 성립한다.

**(3)** 덧셈과 스칼라배의 값은 $n$마다 식으로 정해지므로 재귀 정리의 (1)에 의해 $a + b$와 $\lambda a$는 $F^{\mathbb{Z}_{\ge 0}}$의 원소이고, 함수의 같음에 의해 하나로 정해진다. 따라서 덧셈은 $F^{\mathbb{Z}_{\ge 0}}$ 위의 이항연산이고 스칼라배는 $F \times F^{\mathbb{Z}_{\ge 0}}$에서 $F^{\mathbb{Z}_{\ge 0}}$으로의 함수이다. 영수열을 $o$, $n$에서의 값이 $-a_n$인 수열을 $a'$이라 하자. $a, b, c \in F^{\mathbb{Z}_{\ge 0}}$와 $\lambda, \mu \in F$에 대하여, $0$ 이상인 모든 정수 $n$에서 양쪽의 $n$에서의 값을 계산하면 다음과 같다. 각 등식은 [[ring|환]]의 정의(덧셈군이 아벨군, 곱셈의 결합법칙, 분배법칙), [[field|체]]의 정의(가환이고 $1$이 곱셈의 항등원)에서 나온다.

- $((a + b) + c)_n = (a_n + b_n) + c_n = a_n + (b_n + c_n) = (a + (b + c))_n$
- $(a + b)_n = a_n + b_n = b_n + a_n = (b + a)_n$
- $(a + o)_n = a_n + 0 = a_n$, $(a + a')_n = a_n + (-a_n) = 0 = o_n$
- $(\lambda(\mu a))_n = \lambda(\mu a_n) = (\lambda\mu)a_n = ((\lambda\mu)a)_n$
- $((\lambda + \mu)a)_n = (\lambda + \mu)a_n = \lambda a_n + \mu a_n = (\lambda a + \mu a)_n$
- $(\lambda(a + b))_n = \lambda(a_n + b_n) = \lambda a_n + \lambda b_n = (\lambda a + \lambda b)_n$
- $(1a)_n = 1a_n = a_n$

함수의 같음에 의해 처음 셋은 덧셈이 결합법칙과 교환법칙을 만족하고 $o$가 항등원, $a'$이 $a$의 역원임을 뜻하므로 $(F^{\mathbb{Z}_{\ge 0}}, +)$는 [[group|아벨군]]이고, 나머지 넷은 [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건 (i)–(iv)이다. 따라서 $F^{\mathbb{Z}_{\ge 0}}$은 $F$ 위의 벡터공간이고 영벡터는 $o$, $a$의 덧셈 역원은 $a'$이다(군의 항등원과 역원은 하나뿐이다).

**(4)의 (i)** 재귀 정리의 (1)에 의해 $(n, (\sigma, \tau)) \in \mathbb{Z}_{\ge 0} \times (F \times F)$에서의 값이 $c_1 \tau + c_0 \sigma$인 함수 $g$가 있다. $F$의 수열 $a$가 해인 것은 정확히 모든 $n \ge 0$에서 $a_{n+2} = g(n, (a_n, a_{n+1}))$일 때이므로, (2)를 $X = F$와 이 $g$에 쓰면 (i)이 나온다.

**(4)의 (ii)** [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 부분공간의 조건 (i)–(iii)을 확인한다. [[ring-basic-properties|환의 기본 성질]]의 (1)에 의해 $c_1 0 + c_0 0 = 0$이므로 영수열은 해이다. $a$, $b$가 해이고 $\lambda \in F$이면, $0$ 이상인 모든 정수 $n$에서 분배법칙과 교환법칙, 결합법칙에 의해
$$
\begin{aligned}
(a + b)_{n+2} &= (c_1 a_{n+1} + c_0 a_n) \\
&\quad + (c_1 b_{n+1} + c_0 b_n) \\
&= c_1 (a + b)_{n+1} \\
&\quad + c_0 (a + b)_n, \\
(\lambda a)_{n+2} &= \lambda(c_1 a_{n+1} + c_0 a_n) \\
&= c_1 (\lambda a)_{n+1} \\
&\quad + c_0 (\lambda a)_n
\end{aligned}
$$
이므로 $a + b$와 $\lambda a$는 해이다.

**(4)의 (iii)** (ii)와 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)에 의해 $\operatorname{Sol}_F(c_1, c_0)$은 $F$ 위의 벡터공간이고 그 안의 일차결합은 $F^{\mathbb{Z}_{\ge 0}}$에서 계산한 것과 같다. 길이 $2$인 열 $u, v$와 스칼라 $\lambda$, $\mu$의 일차결합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 $\lambda u + \mu v$이고, (3)의 정의에 의해 그 $n$에서의 값은 $\lambda u_n + \mu v_n$이다.

$D \ne 0$이라 하자. [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해, 모든 해 $a$에 대하여 $a = \lambda u + \mu v$인 $(\lambda, \mu)$가 진술의 값으로 있고 그것뿐임을 보이면 된다. $D \ne 0$이므로 $D^{-1}$이 있다([[field|체]]).

있음: $\lambda$, $\mu$를 진술의 값으로 두고 $w = \lambda u + \mu v$라 하자. (ii)에 의해 $w$는 해이다. 가환환의 계산으로
$$
\begin{aligned}
w_0 &= \lambda u_0 + \mu v_0 \\
&= D^{-1}\bigl((a_0 v_1 - a_1 v_0)u_0 \\
&\qquad + (u_0 a_1 - u_1 a_0)v_0\bigr) \\
&= D^{-1}\bigl(a_0 (u_0 v_1 - u_1 v_0)\bigr) = a_0
\end{aligned}
$$
이다($a_1$이 붙은 두 항 $-a_1 v_0 u_0$과 $u_0 a_1 v_0$이 지워진다). 같은 방법으로
$$
\begin{aligned}
w_1 &= \lambda u_1 + \mu v_1 \\
&= D^{-1}\bigl((a_0 v_1 - a_1 v_0)u_1 \\
&\qquad + (u_0 a_1 - u_1 a_0)v_1\bigr) \\
&= D^{-1}\bigl(a_1 (u_0 v_1 - u_1 v_0)\bigr) = a_1
\end{aligned}
$$
이다($a_0$이 붙은 두 항 $a_0 v_1 u_1$과 $-u_1 a_0 v_1$이 지워진다). $w$와 $a$는 처음 두 항이 같은 해이므로 (i)에 의해 $w = a$이다.

하나뿐임: $a = \lambda' u + \mu' v = \lambda'' u + \mu'' v$라 하고 $p = \lambda' - \lambda''$, $q = \mu' - \mu''$라 하자. $n = 0$, $1$에서의 값을 비교하면
$$
p u_0 + q v_0 = 0, \quad p u_1 + q v_1 = 0
$$
이다. 첫째 식에 $v_1$을, 둘째 식에 $v_0$을 곱해 빼면 $p(u_0 v_1 - u_1 v_0) = 0$, 곧 $pD = 0$이다. 둘째 식에 $u_0$을, 첫째 식에 $u_1$을 곱해 빼면 $qD = 0$이다. 체는 정역이고([[field|체]]의 (3)) $D \ne 0$이므로 [[integral-domain|정역]]의 정의에 의해 $p = q = 0$, 곧 $\lambda' = \lambda''$, $\mu' = \mu''$이다.

$D = 0$이라 하자. $w = v_1 u - u_1 v$는 (ii)에 의해 해이고 $w_0 = v_1 u_0 - u_1 v_0 = D = 0$, $w_1 = v_1 u_1 - u_1 v_1 = 0$이다. 영수열도 처음 두 항이 $0$, $0$인 해이므로 (i)에 의해 $w$는 영수열이다. $v_1 \ne 0$이거나 $u_1 \ne 0$이면 계수 $v_1$, $-u_1$ 가운데 $0$이 아닌 것이 있으므로 열 $u, v$는 일차종속이다. $u_1 = v_1 = 0$이면 같은 방법으로 $w' = v_0 u - u_0 v$는 $w'_0 = 0$, $w'_1 = v_0 u_1 - u_0 v_1 = 0$인 해이므로 영수열이고, $v_0 \ne 0$이거나 $u_0 \ne 0$이면 열은 일차종속이다. 남은 경우는 $u_0 = u_1 = 0$이고, 이때 (i)에 의해 $u$는 영수열이므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (3)의 (i)에 의해 열은 일차종속이다. 기저는 일차독립인 열이므로 어느 경우에도 $u, v$는 기저가 아니다.

**(4)의 (iv)** (i)에 의해 $s$와 $t$가 있다. $s_0 t_1 - s_1 t_0 = 1 \cdot 1 - 0 \cdot 0 = 1 \ne 0$([[ring|환]]의 단위원은 $0$과 다르다)이므로 (iii)에 의해 열 $s, t$는 기저이고, 해 $a$의 좌표는 $1^{-1}(a_0 \cdot 1 - a_1 \cdot 0) = a_0$과 $1^{-1}(1 \cdot a_1 - 0 \cdot a_0) = a_1$이다. 길이 $2$인 기저가 있으므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $\operatorname{Sol}_F(c_1, c_0)$은 $F$ 위에서 $2$차원이다.
:::

## 예시와 반례

:::example[정수에서 두 항으로 정한 함수]
(2)를 $X = \mathbb{Z}$, $a = 2$, $b = -1$과 $(n, (\sigma, \tau))$에서의 값이 $\sigma\tau - n$인 함수 $g$에 쓰면, $x_0 = 2$, $x_1 = -1$이고 모든 $n \ge 0$에서 $x_{n+2} = x_n x_{n+1} - n$인 함수 $x : \mathbb{Z}_{\ge 0} \to \mathbb{Z}$가 정확히 하나 있습니다. 정수의 합·곱·차는 정수라는 기본 성질([[even-and-odd|짝수와 홀수]]에서 증명 없이 받아들임)에 의해 $g$의 값은 $\mathbb{Z}$에 속합니다. 처음 항들은
$$
\begin{aligned}
x_2 &= 2 \cdot (-1) - 0 = -2, \\
x_3 &= (-1)(-2) - 1 = 1, \\
x_4 &= (-2) \cdot 1 - 2 = -4, \\
x_5 &= 1 \cdot (-4) - 3 = -7
\end{aligned}
$$
입니다. 점화식이 선형이 아니고 $n$에 따라 달라져도 (2)는 쓸 수 있습니다.
:::

:::example[실수 위의 점화식의 기저 s, t]
$F = \mathbb{R}$([[field|체]]의 (4)), $c_1 = 2$, $c_0 = 3$이면 점화식은 $a_{n+2} = 2a_{n+1} + 3a_n$입니다. (4)의 (iv)의 두 해는
$$
\begin{aligned}
s &: 1, 0, 3, 6, 21, 60, \dots \\
t &: 0, 1, 2, 7, 20, 61, \dots
\end{aligned}
$$
로 시작합니다(예: $s_4 = 2 \cdot 6 + 3 \cdot 3 = 21$, $t_5 = 2 \cdot 20 + 3 \cdot 7 = 61$. 정수끼리의 계산은 실수로서의 계산과 같습니다([[real-number-arithmetic|실수의 계산 법칙]]의 (K7))). $a_0 = 2$, $a_1 = -1$인 해 $a$는 좌표가 $2$, $-1$이므로 $a = 2s - t$이고, 처음 항은 $2, -1, 4, 5, 22, 59$입니다. 점화식으로 직접 계산해도 $a_2 = 2(-1) + 3 \cdot 2 = 4$, $a_3 = 2 \cdot 4 + 3(-1) = 5$, $a_4 = 2 \cdot 5 + 3 \cdot 4 = 22$, $a_5 = 2 \cdot 22 + 3 \cdot 5 = 59$로 같습니다.
:::

:::counterexample[서로 다른 두 해 s 와 2s]
바로 위 예시의 점화식에서 $u = s$, $v = 2s$는 서로 다른 해입니다($u_0 = 1 \ne 2 = v_0$). 그러나
$$
D = u_0 v_1 - u_1 v_0 = 1 \cdot 0 - 0 \cdot 2 = 0
$$
이므로 (4)의 (iii)에 의해 열 $u, v$는 기저가 아닙니다. 실제로 $\lambda u + \mu v$의 $1$에서의 값은 $\lambda \cdot 0 + \mu \cdot 0 = 0$이므로, $t_1 = 1$인 해 $t$는 이 꼴로 나타나지 않습니다. 두 해가 서로 다르더라도 기저가 아닐 수 있습니다.
:::

## 확인 질문

:::check[계수가 $c_1 = 0$, $c_0 = 1$인 점화식의 해를 $a_0$, $a_1$로 나타내면?]
점화식은 $a_{n+2} = a_n$입니다. (4)의 (iv)의 기저는 $s : 1, 0, 1, 0, \dots$와 $t : 0, 1, 0, 1, \dots$이고, 모든 해는 $a = a_0 s + a_1 t$, 곧 짝수 번째 항이 모두 $a_0$, 홀수 번째 항이 모두 $a_1$인 수열입니다.
:::

:::check[계수가 둘 다 $0$인 점화식의 해 공간은 몇 차원인가?]
점화식은 $a_{n+2} = 0$이므로 해는 $a_0$, $a_1$이 아무 값이고 $n \ge 2$에서 $a_n = 0$인 수열입니다. 그래도 (4)의 (iv)에 의해 해 공간은 $2$차원이고, 기저는 $s : 1, 0, 0, \dots$와 $t : 0, 1, 0, \dots$입니다.
:::
