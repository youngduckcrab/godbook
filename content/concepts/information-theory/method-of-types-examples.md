---
title: 유형의 방법으로 하는 계산
title_en: Computations with the Method of Types
aliases: [유형의 방법의 예, 평균이 정해진 값 이상일 확률, examples of the method of types, large deviations of the average of three letters]
kind: proposition
field: information-theory
msc: ["94A15", "60F10"]
level: undergrad
summary: 글자가 셋이고 길이가 4 인 기호열을 유형으로 나누어 모두 센다. 비율이 1/2, 1/4, 1/4 인 유형류의 크기를 엔트로피와 견준다. 0, 1, 2 를 같은 확률로 되풀이해 뽑을 때 평균이 10/7 이상일 확률의 지수를 사노프 정리로 구하고, 그 지수를 정하는 분포가 1/7, 2/7, 4/7 임을 보인다.
requires: [set, finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, factorial-from-zero, natural-logarithm, laws-of-logarithm, exponential-function, upper-bound-and-supremum, limit-is-unique, open-ball, interior-and-closure, closure-in-a-metric-space, uniform-distribution, entropy-of-a-finite-distribution, relative-entropy, self-information-and-aep, type-of-a-string, number-of-types, size-of-a-type-class, sanov-theorem]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 (3.10) (p.33), 5절 Corollary 5.3 (5.8) (p.42), (5.26) (p.45), 7절 Theorem 7.2 (7.6) (p.65), Proposition 7.4 (p.65), (7.14), Proposition 7.7, (7.17), (7.20) (p.66), 증명의 (7.30), (7.31) (p.68)"
    checked: original
    note: "(1)은 출처의 (3.10)을, (2)는 (5.26)을 작은 알파벳에서 계산한 것이다. (3)은 크라메르 정리 (7.6)에서 A = {0, 1, 2}, E(a) = a 인 경우이고, 사노프 정리로 옮기는 길도 (7.30), (7.31)과 같다. s 는 출처의 분포 (7.14)에서 β = −ln 2 인 것이고, (ii)는 Proposition 7.7 을 이 경우에 계산한 것이다. 출처의 (7.20)은 평균이 x 인 p 에서의 식이고, 이 항목의 (i)은 모든 p 에서의 식이다. 기준이 q 의 평균일 때 출처의 함수 I_q 의 값이 0 이라는 첫째 확인 질문의 사실은 Proposition 7.4 의 둘째 문장이고, 기준이 가장 큰 값일 때의 둘째 확인 질문은 (7.17)의 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유형 $t_x$, $n$-유형, 유형류 $\operatorname{Tc}_n(t)$, 확률 $P_q^n$은 [[type-of-a-string|기호열의 유형과 유형류]]의 것이고, $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]], $\operatorname{D}$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이다. $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. 원소가 셋인 집합 위의 함수는 값을 차례로 적어 $(u_1, u_2, u_3)$으로 쓴다.

1. (길이 $4$인 기호열) $|A| = 3$이고 $n = 4$이면 $n$-유형은 $15$개이다. 글자가 나오는 횟수를 큰 것부터 적으면 유형과 유형류의 크기는 다음과 같다.
   - $4, 0, 0$인 유형이 $3$개이고 유형류의 원소는 $1$개씩이다.
   - $3, 1, 0$인 유형이 $6$개이고 유형류의 원소는 $4$개씩이다.
   - $2, 2, 0$인 유형이 $3$개이고 유형류의 원소는 $6$개씩이다.
   - $2, 1, 1$인 유형이 $3$개이고 유형류의 원소는 $12$개씩이다.
2. (비율이 $1/2$, $1/4$, $1/4$인 기호열) $|A| = 3$이고 $t = (1/2, 1/4, 1/4)$이면 $\operatorname{H}(t) = \frac{3}{2}\ln 2$이다. 모든 자연수 $j$에서 $t$는 $4j$-유형이고
   $$
   |\operatorname{Tc}_{4j}(t)| = \frac{(4j)!}{(2j)!\,j!\,j!}
   $$
   이며
   $$
   \lim_{j \to \infty} \frac{1}{4j} \ln \frac{(4j)!}{(2j)!\,j!\,j!} = \frac{3}{2}\ln 2
   $$
   이다.
3. (세 수의 평균) $A = \{0, 1, 2\}$, $q = (1/3, 1/3, 1/3)$, $s = (1/7, 2/7, 4/7)$이라 하고, $p \in \operatorname{PM}(A)$에서 $M(p) = p(1) + 2p(2)$로 쓰자.
   - (i) 모든 $p \in \operatorname{PM}(A)$에서
     $$
     \begin{aligned}
     &\operatorname{D}(p \,\|\, q) \\
     &= \operatorname{D}(p \,\|\, s) \\
     &\quad + \ln \frac{3}{7} + M(p) \ln 2
     \end{aligned}
     $$
     이다.
   - (ii) $M(s) = 10/7$이다. $M(p) \ge 10/7$인 모든 $p \in \operatorname{PM}(A)$에서
     $$
     \begin{aligned}
     &\operatorname{D}(p \,\|\, q) \ge \operatorname{D}(s \,\|\, q) \\
     &\quad = \ln \frac{3}{7} + \frac{10}{7}\ln 2
     \end{aligned}
     $$
     이고, 등호가 성립하는 것은 정확히 $p = s$일 때이다.
   - (iii) $x \in A^n$에서 $\frac{1}{n}(x_1 + \cdots + x_n) \ge \frac{10}{7}$일 확률을 $w_n$이라 하면, $w_n = P_q^n(M(t_x) \ge 10/7) > 0$이고
     $$
     \begin{aligned}
     &\lim_{n \to \infty} \frac{1}{n}\ln w_n \\
     &\quad = -\ln \frac{3}{7} - \frac{10}{7}\ln 2
     \end{aligned}
     $$
     이다. 이 수는 약 $-0.1429$이다.
:::

:::english
The type $t_x$, $n$-types, type classes $\operatorname{Tc}_n(t)$ and the probability $P_q^n$ are as in the entry on types and type classes; $\operatorname{H}$ is the entropy and $\operatorname{D}$ the relative entropy. $\ln$ and $\exp$ are the natural logarithm and the exponential function. A function on a set with three elements is written $(u_1, u_2, u_3)$ by listing its values.

1. (Strings of length $4$) If $|A| = 3$ and $n = 4$, there are $15$ $n$-types. Listing the numbers of occurrences of the letters from the largest, the types and the sizes of the type classes are as follows.
   - There are $3$ types with counts $4, 0, 0$, and each type class has $1$ element.
   - There are $6$ types with counts $3, 1, 0$, and each type class has $4$ elements.
   - There are $3$ types with counts $2, 2, 0$, and each type class has $6$ elements.
   - There are $3$ types with counts $2, 1, 1$, and each type class has $12$ elements.
2. (Strings with proportions $1/2$, $1/4$, $1/4$) If $|A| = 3$ and $t = (1/2, 1/4, 1/4)$, then $\operatorname{H}(t) = \frac{3}{2}\ln 2$. For every natural number $j$, $t$ is a $4j$-type,
   $$
   |\operatorname{Tc}_{4j}(t)| = \frac{(4j)!}{(2j)!\,j!\,j!},
   $$
   and
   $$
   \lim_{j \to \infty} \frac{1}{4j} \ln \frac{(4j)!}{(2j)!\,j!\,j!} = \frac{3}{2}\ln 2.
   $$
3. (The average of three numbers) Let $A = \{0, 1, 2\}$, $q = (1/3, 1/3, 1/3)$, $s = (1/7, 2/7, 4/7)$, and write $M(p) = p(1) + 2p(2)$ for $p \in \operatorname{PM}(A)$.
   - (i) For all $p \in \operatorname{PM}(A)$,
     $$
     \begin{aligned}
     &\operatorname{D}(p \,\|\, q) \\
     &= \operatorname{D}(p \,\|\, s) \\
     &\quad + \ln \frac{3}{7} + M(p) \ln 2.
     \end{aligned}
     $$
   - (ii) $M(s) = 10/7$. For all $p \in \operatorname{PM}(A)$ with $M(p) \ge 10/7$,
     $$
     \begin{aligned}
     &\operatorname{D}(p \,\|\, q) \ge \operatorname{D}(s \,\|\, q) \\
     &\quad = \ln \frac{3}{7} + \frac{10}{7}\ln 2,
     \end{aligned}
     $$
     with equality exactly when $p = s$.
   - (iii) Let $w_n$ be the probability that $\frac{1}{n}(x_1 + \cdots + x_n) \ge \frac{10}{7}$ for $x \in A^n$. Then $w_n = P_q^n(M(t_x) \ge 10/7) > 0$ and
     $$
     \begin{aligned}
     &\lim_{n \to \infty} \frac{1}{n}\ln w_n \\
     &\quad = -\ln \frac{3}{7} - \frac{10}{7}\ln 2.
     \end{aligned}
     $$
     This number is about $-0.1429$.
:::

## 직관

(1)은 유형으로 나누어 세는 일이 빠짐없이 되는지를 손으로 확인하는 표입니다. 이 표에서는 횟수가 고를수록 유형류가 큽니다.

(3)은 사노프 정리로 하는 전형적인 계산입니다. $0$, $1$, $2$를 똑같은 확률로 뽑으면 평균은 $1$ 근처에 있기 마련인데, 평균이 $10/7$ 이상이려면 큰 수가 많이 나와야 합니다. 그런 비율은 여러 가지입니다. $2$만 많이 나와도 되고, $0$을 거의 빼고 $1$과 $2$를 섞어도 됩니다. 이 가운데 $q$에서 가장 덜 벗어난 비율, 곧 상대 엔트로피가 가장 작은 것이 확률의 지수를 정합니다.

답이 $s = (1/7, 2/7, 4/7)$인 것은 우연이 아닙니다. $s$의 값은 이웃한 글자로 갈 때마다 두 배가 됩니다. 그래서 $\ln(s(a)/q(a))$가 $a$에 대한 일차식이 되고, $p$로 평균하면 $M(p)$만 남습니다. 이런 꼴로 기울인 분포를 쓰면 평균에 관한 조건 아래에서 상대 엔트로피의 최솟값을 바로 읽을 수 있습니다. $10/7$은 계산이 깔끔하도록 $s$에 맞추어 고른 값입니다.

## 증명

:::idea
(1)과 (2)는 유형류의 크기를 계승으로 적은 식과 그 어림이다. (3)은 상대 엔트로피에서 $s$에 대한 상대 엔트로피를 떼어 내고 깁스 부등식을 쓴 뒤 사노프 정리에 넣는다.
:::

:::hint
$a \in \{0, 1, 2\}$에서 $s(a)/q(a) = \frac{3}{7} \cdot 2^a$이다.
:::

:::proof
**(1)의 증명.** [[number-of-types|유형의 개수]]의 (1)에 의해 $n$-유형은 $C(6, 2) = 15$개이다. 합이 $4$인 $0$ 이상인 정수 셋을 큰 것부터 적으면 진술의 네 가지이고, 글자에 나누어 주는 방법은 차례로 $3$, $6$, $3$, $3$가지이다. [[type-of-a-string|기호열의 유형과 유형류]]의 (3)의 (ii)에 의해 유형류의 크기는 차례로
$$
\begin{aligned}
&\frac{4!}{4!} = 1, \quad \frac{4!}{3!\,1!} = 4, \\
&\frac{4!}{2!\,2!} = 6, \quad \frac{4!}{2!\,1!\,1!} = 12
\end{aligned}
$$
이다.

**(2)의 증명.** 엔트로피의 정의에 의해
$$
\operatorname{H}(t) = \tfrac{1}{2}\ln 2 + 2 \cdot \tfrac{1}{4} \cdot 2\ln 2 = \tfrac{3}{2}\ln 2
$$
이다. $4j\,t = (2j, j, j)$이므로 $t$는 $4j$-유형이고, 유형류의 크기는 같은 항목의 (3)의 (ii)에서 나온다. [[size-of-a-type-class|유형류의 크기]]의 (4)에서 $n = 4j$로 두고 유형의 개수의 (3)을 쓰면 극한이 나온다.

**(3)의 증명.** (i) $q$와 $s$의 값은 모두 양수이므로 모든 $p$가 두 분포로 지배된다. $a \in A$에서 $s(a)/q(a) = \frac{3}{7} \cdot 2^a$이고, 상대 엔트로피의 정의와 [[laws-of-logarithm|로그의 성질]]의 (1)–(3)에 의해
$$
\begin{aligned}
&\operatorname{D}(p \,\|\, q) - \operatorname{D}(p \,\|\, s) \\
&= \sum_{a \in \operatorname{supp} p} p(a) \ln \frac{s(a)}{q(a)} \\
&= \sum_{a \in A} p(a)\Bigl(\ln \frac{3}{7} + a \ln 2\Bigr) \\
&= \ln \frac{3}{7} + M(p)\ln 2
\end{aligned}
$$
이다.

(ii) $M(s) = \frac{2}{7} + \frac{8}{7} = \frac{10}{7}$이다. (i)에서 $p = s$로 두면 $\operatorname{D}(s \,\|\, q) = \ln \frac{3}{7} + \frac{10}{7}\ln 2$이다. $M(p) \ge 10/7$이면 $\ln 2 > 0$이므로 (i)에 의해
$$
\begin{aligned}
&\operatorname{D}(p \,\|\, q) - \operatorname{D}(s \,\|\, q) \\
&= \operatorname{D}(p \,\|\, s) + \Bigl(M(p) - \frac{10}{7}\Bigr)\ln 2
\end{aligned}
$$
이고 두 항은 $0$ 이상이다. 등호가 성립하면 $\operatorname{D}(p \,\|\, s) = 0$이므로 상대 엔트로피의 (2)에 의해 $p = s$이고, $p = s$이면 등호가 성립한다.

(iii) 기호열의 유형과 유형류의 (5)에서 $u(a) = a$로 두면 $x_1 + \cdots + x_n = n\,M(t_x)$이므로, $E = \{p \in \operatorname{PM}(A) : M(p) \ge 10/7\}$로 두면 $w_n = P_q^n(t_x \in E)$이다. $x = (2, \dots, 2)$는 $M(t_x) = 2$이고 $q^n(x) > 0$이므로 $w_n > 0$이다. [[sanov-theorem|사노프 정리]]의 거리 $d$와 내부, 폐포를 쓰자. $p, p' \in \operatorname{PM}(A)$이면 $|M(p) - M(p')| \le 3d(p, p')$이다. 따라서 $M(p) > 10/7$이면 $d(p, p') < \frac{1}{3}(M(p) - \frac{10}{7})$인 $p'$은 모두 $E$에 들고, $p \in \operatorname{Int} E$이다. $e = (0, 0, 1)$은 $M(e) = 2$이므로 $\operatorname{Int} E$의 원소이다. $p \in E$이고 $0 < \theta \le 1$이면 $p_\theta = (1 - \theta)p + \theta e$는 $\operatorname{PM}(A)$의 원소이고
$$
\begin{aligned}
M(p_\theta) &= (1 - \theta)M(p) + 2\theta \\
&> \frac{10}{7}
\end{aligned}
$$
이며 $d(p, p_\theta) = \theta\,d(p, e) \le \theta$이다. 그러므로 $p$에 얼마든지 가까운 $\operatorname{Int} E$의 점이 있고, [[closure-in-a-metric-space|거리공간에서의 폐포]]의 (1)에 의해 $E \subseteq \overline{\operatorname{Int} E}$이다. (ii)에 의해 $E$에서 상대 엔트로피의 하한은 $\operatorname{D}(s \,\|\, q)$이므로 사노프 정리의 (4)가 극한을 준다.
:::

## 예시와 반례

:::example[길이가 4인 기호열을 모두 더하기]
(1)의 표에서 유형류의 크기를 모두 더하면
$$
3 \cdot 1 + 6 \cdot 4 + 3 \cdot 6 + 3 \cdot 12 = 81
$$
이고 $3^4 = 81$과 같습니다. 유형류들이 기호열 전체를 빠짐도 겹침도 없이 나누기 때문입니다.
:::

:::example[유형류의 크기가 엔트로피로 다가가는 모습]
(2)의 유형류에서 $\frac{1}{n}\ln|\operatorname{Tc}_n(t)|$는 $n = 4$일 때 약 $0.6212$, $n = 40$일 때 약 $0.9444$, $n = 400$일 때 약 $1.0244$, $n = 4000$일 때 약 $1.0376$입니다. 극한은 $\frac{3}{2}\ln 2 \approx 1.0397$입니다. [[size-of-a-type-class|유형류의 크기]]의 (4)가 허락하는 차이는 $n = 4000$에서 약 $0.0062$이고, 실제 차이는 약 $0.0021$입니다.
:::

:::example[평균이 10/7 이상일 확률]
(3)에서 $n = 70$이면 $w_{70} \approx 5.74 \times 10^{-6}$입니다. $\exp(-70\operatorname{D}(s \,\|\, q)) \approx 4.52 \times 10^{-5}$와 견주면 여덟 배쯤 작습니다. $\frac{1}{n}\ln w_n$은 $n = 70$에서 약 $-0.1724$, $n = 700$에서 약 $-0.1475$, $n = 2100$에서 약 $-0.1447$이고, 극한은 약 $-0.1429$입니다.
:::

:::counterexample[가장 가까운 유형을 눈대중으로 고른 경우]
평균이 $10/7$이 되게 하는 비율로 $p = (2/7, 0, 5/7)$이나 $p = (0, 4/7, 3/7)$도 있습니다. 상대 엔트로피는 약 $0.5003$과 $0.4157$로, $s$에서의 $0.1429$보다 훨씬 큽니다. 조건을 만족하는 비율을 아무거나 하나 잡아 [[sanov-theorem|사노프 정리]]의 (2)를 쓰면 옳은 아래의 한계를 얻지만, 그 지수는 극한이 아닙니다.
:::

## 확인 질문

:::check[(3)에서 $10/7$을 $1$로 바꾸면 극한은 무엇이 되는가?]
$M(q) = 1$이므로 $q$가 조건을 만족하고, 상대 엔트로피의 하한은 $\operatorname{D}(q \,\|\, q) = 0$입니다. $\operatorname{Int} E$와 폐포에 관한 가정은 같은 방법으로 확인되므로 극한은 $0$입니다.
:::

:::check[(3)에서 $10/7$을 $2$로 바꾸면 확률은 얼마인가?]
평균이 $2$ 이상인 열은 $(2, \dots, 2)$ 하나이므로 확률은 $1/3^n$이고 $\frac{1}{n}\ln$을 씌운 값은 모든 $n$에서 $-\ln 3$입니다. 이때 $E = \{(0, 0, 1)\}$의 내부는 비어 있어 사노프 정리의 (4)를 쓸 수는 없지만, 상대 엔트로피의 값 $\ln 3$은 그대로 맞습니다.
:::
