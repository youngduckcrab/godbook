---
title: 다벤포트–캐슬스 보조정리
title_en: Davenport–Cassels Lemma
aliases: [다벤포트-캐슬스 보조정리, 오브리의 정리, 유리수해에서 정수해로, Davenport-Cassels lemma, Aubry-Davenport-Cassels theorem]
kind: lemma
field: number-theory
msc: ["11E25", "11E12", "11D09"]
level: undergrad
summary: "정수점에서 정수값을 갖는 유리수 계수의 이차형식 q 가 있어, 정수점이 아닌 유리수점마다 두 점의 차에서 q 의 값의 절댓값이 0 보다 크고 1 보다 작은 정수점이 있다고 하자. 그러면 q 가 유리수점에서 갖는 정수값은 정수점에서도 갖는다. 특히 유리수 세 개의 제곱의 합인 정수는 정수 세 개의 제곱의 합이다. 유리수점과 정수점을 잇는 직선으로 분모가 더 작은 점을 얻는 일을 되풀이하는 증명이다."
requires: [real-number-arithmetic, power-of-a-real-number, absolute-value, order-properties-of-reals, well-ordering-principle, real-function-space, quadratic-form, self-adjoint-map, diagonalizable, rational-numbers-field, floor-function, even-and-odd]
proof: full
sources:
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, Theorem 1 (Aubry, Davenport-Cassels) 과 그 뒤의 문단, p.1–2; 2.2절 Example 2.2, 2.3절 Example 2.4, 2.5, p.9; Example 2.7, Theorem 8 과 증명, p.10; Example 2.8, p.10–11; References [1], p.25"
    checked: original
    note: "Theorem 1 은 정수 성분의 대칭행렬이 정하는 양의 정부호 이차형식에 대한 진술이고 가정은 q(x − y) < 1 이다. Theorem 8 은 노름이 있는 정역 위의 진술이다. (2)의 a, B, t′, X′ 과 두 등식은 Theorem 8 의 증명의 a, b, T, X 와 'Claim' 둘을 정수의 경우로 쓴 것이다. (3)은 대칭행렬의 성분을 정수로 한정하지 않고 정수점에서의 값이 정수라고만 하며, 양의 정부호 대신 0 < |q(x − y)| 를 가정에 넣는다. (4)에서 n = 3 인 경우는 출처 p.1–2 가 가장 가까운 정수를 잡아 3/4 으로 어림하는 것과 같다. 반례 '차에서의 값이 0 이 되는 x² − y²' 의 형식은 출처 Example 2.7(p.10)의 것이고, 반례 '유리수 네 개의 제곱의 합' 의 점은 출처 p.2 가 모든 좌표가 1/2 인 점에서 값 n/4 를 계산하는 것의 n = 4 인 경우이다. 확인 질문 'x² + xy + y² 에도 (3)을 쓸 수 있습니까?' 의 형식은 출처 p.11 에도 나온다. Example 2.2 는 양의 정수를 계수로 하는 대각형에서 가장 가까운 정수점과의 차에서의 값의 상한이 계수의 합의 1/4 이라고 적는다. Example 2.5 는 ax² 에 (3)의 결론이 성립하는 것이 a 가 제곱 인수를 갖지 않을 때라고 하는데, 반례 '1 보다 작다를 1 이하로 바꾼 (나)' 의 4x² 은 그렇지 않은 경우이다. Example 2.4 는 확인 질문 '(4)에서 $n = 1$인 경우는 어떤 사실입니까?' 의 답을 정역에서 적은 것이다. 역사와 맥락은 p.2 와 참고문헌 [1](Aubry, 1912)에 따른다."
  - ref: dacar-euclidean-adc-forms
    loc: "3절 The theorem, Theorem 1 과 증명, p.2–3; Corollary 2, p.3"
    checked: original
    note: "출처는 일차항과 상수항이 있는 이차다항식까지 다루고, 가정에 차에서의 값의 노름이 0 보다 크다는 것을 넣는다. (3)의 가정이 이 꼴이다. 증명은 x 와 y 를 지나는 직선 위에서 다른 근 τ′ 을 구해 분모가 줄어드는 점을 얻는다. 직관의 설명이 이 길이고, 증명 본문은 Clark 의 계산을 따른다."
  - ref: stein-elementary-number-theory
    loc: "5.8절 Exercises 5.9, p.122; Answers and Hints, Chapter 5 의 9, p.153"
    checked: original
    note: "두 유리수의 제곱의 합인 자연수가 두 정수의 제곱의 합이라는, (4)의 n = 2 인 경우이다. 출처의 풀이는 두 제곱수의 합 정리에서 소수의 지수의 짝홀을 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $A$는 모든 성분이 유리수인 $n \times n$ [[self-adjoint-map|대칭행렬]]이다. 유리수는 실수이므로 $A$는 실행렬이고, 쌍선형 형식 $L_A$와 이차형식 $q_A$는 [[quadratic-form|쌍선형 형식과 이차형식]]의 것이다. $n = 1$이면 $q_A(x) = a_{1,1}x_1^2$이고, $n = 2$이면 $q_A(x) = a_{1,1}x_1^2 + 2a_{1,2}x_1x_2 + a_{2,2}x_2^2$이다. $x_1, \dots, x_n$이 모두 유리수인 $x \in \mathbb{R}^n$ 전체의 집합을 $\mathbb{Q}^n$, 모두 정수인 $x \in \mathbb{R}^n$ 전체의 집합을 $\mathbb{Z}^n$으로 쓴다. $\mathbb{Z}^n$의 원소를 **정수점**, $\mathbb{Q}^n$의 원소를 **유리수점**이라 한다. 실수 $c$의 절댓값은 $|c|$이다.

1. (전개) $x, y \in \mathbb{R}^n$이고 $\alpha$, $\beta$가 실수이면
   $$
   \begin{aligned}
   q_A(\alpha x + \beta y) &= \alpha^2 q_A(x) \\
   &\quad + 2\alpha\beta\, L_A(x, y) \\
   &\quad + \beta^2 q_A(y)
   \end{aligned}
   $$
   이다.
2. (분모를 줄이는 한 걸음) 모든 $z \in \mathbb{Z}^n$에서 $q_A(z)$가 정수라 하자. $e$가 정수, $t$가 자연수, $X, y \in \mathbb{Z}^n$이고 $q_A(X) = t^2 e$라 하자. $x = t^{-1}X$로 두고
   $$
   \begin{aligned}
   a &= q_A(y) - e, \\
   B &= 2et - 2L_A(X, y), \\
   t' &= at + B, \\
   X' &= aX + By
   \end{aligned}
   $$
   로 정하자. 그러면 $q_A(x) = e$이고 다음이 성립한다.
   - (i) $a$, $B$, $t'$은 정수이고 $X' \in \mathbb{Z}^n$이다.
   - (ii) $q_A(X') = t'^2 e$이다.
   - (iii) $t' = t\, q_A(x - y)$이다. 따라서 $0 < |q_A(x - y)| < 1$이면 $0 < |t'| < t$이다.
3. (**다벤포트–캐슬스 보조정리**, Davenport–Cassels lemma) 다음 두 가지를 가정하자.
   - (가) 모든 $z \in \mathbb{Z}^n$에서 $q_A(z)$는 정수이다.
   - (나) $\mathbb{Z}^n$에 속하지 않는 모든 $x \in \mathbb{Q}^n$에 대하여 $0 < |q_A(x - y)| < 1$인 $y \in \mathbb{Z}^n$이 있다.

   정수 $e$에 대하여 $q_A(x) = e$인 $x \in \mathbb{Q}^n$이 있으면, $q_A(z) = e$인 $z \in \mathbb{Z}^n$이 있다.
4. (제곱의 합) $n$이 $1$, $2$, $3$ 가운데 하나라 하자. 정수 $e$에 대하여 $e = x_1^2 + \cdots + x_n^2$인 유리수 $x_1, \dots, x_n$이 있으면, $e = z_1^2 + \cdots + z_n^2$인 정수 $z_1, \dots, z_n$이 있다.
:::

:::english
Let $n$ be a natural number and let $A$ be a symmetric $n \times n$ matrix all of whose entries are rational. Since rational numbers are real, $A$ is a real matrix, and the bilinear form $L_A$ and the quadratic form $q_A$ are those of the entry on bilinear and quadratic forms. For $n = 1$ we have $q_A(x) = a_{1,1}x_1^2$, and for $n = 2$ we have $q_A(x) = a_{1,1}x_1^2 + 2a_{1,2}x_1x_2 + a_{2,2}x_2^2$. Write $\mathbb{Q}^n$ for the set of all $x \in \mathbb{R}^n$ with $x_1, \dots, x_n$ all rational, and $\mathbb{Z}^n$ for the set of all $x \in \mathbb{R}^n$ with $x_1, \dots, x_n$ all integers. The elements of $\mathbb{Z}^n$ are called **integer points** and those of $\mathbb{Q}^n$ **rational points**. The absolute value of a real number $c$ is $|c|$.

1. (Expansion) If $x, y \in \mathbb{R}^n$ and $\alpha$, $\beta$ are real numbers, then
   $$
   \begin{aligned}
   q_A(\alpha x + \beta y) &= \alpha^2 q_A(x) \\
   &\quad + 2\alpha\beta\, L_A(x, y) \\
   &\quad + \beta^2 q_A(y).
   \end{aligned}
   $$
2. (One step that lowers the denominator) Suppose that $q_A(z)$ is an integer for every $z \in \mathbb{Z}^n$. Let $e$ be an integer, $t$ a natural number, and $X, y \in \mathbb{Z}^n$ with $q_A(X) = t^2 e$. Put $x = t^{-1}X$ and
   $$
   \begin{aligned}
   a &= q_A(y) - e, \\
   B &= 2et - 2L_A(X, y), \\
   t' &= at + B, \\
   X' &= aX + By.
   \end{aligned}
   $$
   Then $q_A(x) = e$, and the following hold.
   - (i) $a$, $B$, $t'$ are integers and $X' \in \mathbb{Z}^n$.
   - (ii) $q_A(X') = t'^2 e$.
   - (iii) $t' = t\, q_A(x - y)$. Hence if $0 < |q_A(x - y)| < 1$, then $0 < |t'| < t$.
3. (**Davenport–Cassels lemma**) Assume the following two conditions.
   - (a) $q_A(z)$ is an integer for every $z \in \mathbb{Z}^n$.
   - (b) For every $x \in \mathbb{Q}^n$ not in $\mathbb{Z}^n$ there is $y \in \mathbb{Z}^n$ with $0 < |q_A(x - y)| < 1$.

   Let $e$ be an integer. If there is $x \in \mathbb{Q}^n$ with $q_A(x) = e$, then there is $z \in \mathbb{Z}^n$ with $q_A(z) = e$.
4. (Sums of squares) Let $n$ be one of $1$, $2$, $3$, and let $e$ be an integer. If there are rational numbers $x_1, \dots, x_n$ with $e = x_1^2 + \cdots + x_n^2$, then there are integers $z_1, \dots, z_n$ with $e = z_1^2 + \cdots + z_n^2$.
:::

## 직관

원 $x_1^2 + x_2^2 = 2$ 위에 유리수점 $\left(\dfrac{7}{5}, \dfrac{1}{5}\right)$이 있습니다. 이 점에서 정수점을 얻을 수 있을까요? 좌표를 반올림하면 $(1, 0)$인데, 이 점은 원 위에 있지 않습니다. 그 대신 원 위의 점과 반올림한 점을 지나는 직선을 긋습니다. 직선은 원과 한 번 더 만나고, 만나는 점 $(-1, -1)$은 정수점입니다.

늘 한 번에 정수점이 나오는 것은 아닙니다. 그렇지만 새로 만난 점의 좌표를 처음보다 작은 분모로 쓸 수 있습니다. 직선 위의 점을 $y + \tau(x - y)$로 쓰고 $q$의 값이 $e$라는 식을 세우면 $\tau$의 이차방정식이 됩니다. 근 하나는 $\tau = 1$이고, 다른 근의 분모는 $q(x - y)$로 다스려집니다. (2)의 (iii)이 그 결과입니다. 새 분모 $t'$은 처음 분모 $t$에 $q(x - y)$를 곱한 것이고, $x$와 $y$가 가까워서 이 수의 절댓값이 $1$보다 작으면 분모가 줄어듭니다. 자연수인 분모가 끝없이 줄어들 수는 없으므로 언젠가 정수점에 닿습니다.

(4)에서 $n$이 $3$ 이하인 까닭도 여기에 있습니다. 좌표마다 가장 가까운 정수를 잡으면 차이는 $\dfrac{1}{2}$ 이하이고, 제곱의 합은 $\dfrac{n}{4}$ 이하입니다. $n = 3$이면 $\dfrac{3}{4}$이어서 넉넉하지만 $n = 4$이면 $1$이 될 수 있습니다.

## 증명

:::idea
(2)는 (1)로 전개해 확인하는 계산이다. $2L_A(X, y)$를 $2et - B$로, $q_A(y)$를 $a + e$로 바꾸면 두 등식이 나온다. (3)은 $q_A(X) = t^2e$인 정수점 $X$가 있는 자연수 $t$ 가운데 가장 작은 것을 잡고, $t^{-1}X$가 정수점이 아니면 (2)로 더 작은 것을 얻어 모순을 끌어낸다.
:::

:::hint
$2L_A(X, y)$가 정수라는 것은 (1)에서 $\alpha = \beta = 1$로 두면 알 수 있습니다.
:::

:::hint
(iii)은 $t'$ 대신 $tt'$을 계산하는 편이 쉽습니다. $q_A(ty - X)$를 전개해 비교해 보세요.
:::

:::proof
$q_A$, $L_A$를 $q$, $L$로 줄여 쓴다.

**(1)의 증명.** $L$은 쌍선형 형식이고([[quadratic-form|쌍선형 형식과 이차형식]]의 (1)) $A$가 대칭행렬이므로 $L(x, y) = L(y, x)$이다(그 항목의 (2)). $q(z) = L(z, z)$이므로 $z = \alpha x + \beta y$로 두고 두 자리에서 차례로 전개하면 $\alpha^2 L(x, x) + \alpha\beta L(x, y) + \beta\alpha L(y, x) + \beta^2 L(y, y)$이고, 이것이 진술의 식이다. 특히 $\beta = 0$이면 $q(\alpha x) = \alpha^2 q(x)$이다.

**(2)의 증명.** $q(x) = t^{-2}q(X) = e$이다.

(i) (1)에서 $\alpha = \beta = 1$로 두면 $2L(X, y) = q(X + y) - q(X) - q(y)$이다. $X + y$, $X$, $y$는 정수점이므로 오른쪽은 정수이다. 따라서 $a$, $B$, $t'$은 정수이고, $X' = aX + By$의 각 좌표도 정수이다.

(ii) $2L(X, y) = 2et - B$이고 $q(y) = a + e$이므로
$$
\begin{aligned}
q(X') &= a^2 q(X) + aB \cdot 2L(X, y) \\
&\quad + B^2 q(y) \\
&= a^2t^2e + aB(2et - B) \\
&\quad + B^2(a + e) \\
&= e(a^2t^2 + 2aBt + B^2) \\
&= e(at + B)^2 = t'^2 e
\end{aligned}
$$
이다.

(iii) $ty - X = -t(x - y)$이므로 $q(ty - X) = t^2 q(x - y)$이다. 또
$$
\begin{aligned}
tt' &= at^2 + Bt \\
&= \bigl(q(y) - e\bigr)t^2 + 2et^2 \\
&\quad - 2tL(X, y) \\
&= t^2q(y) - 2tL(X, y) + t^2e \\
&= t^2q(y) - 2tL(y, X) + q(X) \\
&= q(ty - X)
\end{aligned}
$$
이다. 따라서 $tt' = t^2 q(x - y)$이고, $t \ne 0$으로 나누면 $t' = t\,q(x - y)$이다. $0 < |q(x - y)| < 1$이면 $|t'| = t\,|q(x - y)|$에서 $0 < |t'| < t$이다.

**(3)의 증명.** 자연수 $t$ 가운데 $q(X) = t^2e$인 $X \in \mathbb{Z}^n$이 있는 것 전체의 집합을 $T$라 하자. $q(x) = e$인 $x \in \mathbb{Q}^n$에 대하여, [[rational-numbers-field|유리수체]]의 (3)에 의해 모든 $d x_k$가 정수인 자연수 $d$가 있다. $dx \in \mathbb{Z}^n$이고 $q(dx) = d^2e$이므로 $d \in T$이다. 따라서 $T$는 공집합이 아니고, [[well-ordering-principle|정렬 원리]]에 의해 최소 원소 $t$를 갖는다. $q(X) = t^2e$인 $X \in \mathbb{Z}^n$을 하나 잡고 $z = t^{-1}X$라 하자. $z \in \mathbb{Q}^n$이고 $q(z) = e$이다.

$z \in \mathbb{Z}^n$임을 보이면 된다. $z \notin \mathbb{Z}^n$이라 하자. 가정 (나)에 의해 $0 < |q(z - y)| < 1$인 $y \in \mathbb{Z}^n$이 있다. 가정 (가)가 있으므로 (2)를 $X$, $t$, $y$에 쓸 수 있고, 정수 $t'$과 $X' \in \mathbb{Z}^n$에 대하여 $q(X') = t'^2e = |t'|^2e$이고 $0 < |t'| < t$이다. $|t'|$은 $t$보다 작은 $T$의 원소이다. 이것은 $t$가 최소라는 것에 어긋난다.

**(4)의 증명.** $A = \operatorname{diag}(1, \dots, 1)$([[diagonalizable|대각화 가능]]의 표기)이라 하면 $A$는 성분이 유리수인 대칭행렬이고 모든 $x \in \mathbb{R}^n$에서 $q(x) = x_1^2 + \cdots + x_n^2$이다([[quadratic-form|쌍선형 형식과 이차형식]]의 (6)). (3)의 가정을 확인한다. (가)는 분명하다. $x \in \mathbb{Q}^n$이고 $x \notin \mathbb{Z}^n$이라 하자. $1 \le k \le n$인 $k$마다 $y_k = \left\lfloor x_k + \dfrac{1}{2} \right\rfloor$로 정하면 [[floor-function|바닥 함수]]의 (1)에 의해 $y_k \le x_k + \dfrac{1}{2} < y_k + 1$이고, 따라서 $-\dfrac{1}{2} \le x_k - y_k < \dfrac{1}{2}$이다. $(x_k - y_k)^2 \le \dfrac{1}{4}$이므로
$$
0 \le q(x - y) \le \frac{n}{4} \le \frac{3}{4} < 1
$$
이다. 정수가 아닌 좌표 $x_k$가 있고 그 $k$에서 $x_k - y_k \ne 0$이므로 $q(x - y) > 0$이다. 따라서 (나)도 성립하고, (3)에서 결론을 얻는다.
:::

(3)의 증명은 정수점 $z$를 찾는 방법도 알려 줍니다. 아무 유리수점에서나 시작해 (2)를 되풀이하면 됩니다. $t'$이 음수로 나오면 $t'$과 $X'$의 부호를 함께 바꿉니다.

## 예시와 반례

:::example[원 위의 점을 한 걸음에 옮기기]
$q(x) = x_1^2 + x_2^2$, $e = 2$이고 $X = (7, 1)$, $t = 5$입니다. $49 + 1 = 25 \cdot 2$입니다. $y = (1, 0)$으로 잡으면 $a = 1 - 2 = -1$이고 $L(X, y) = 7$이므로 $B = 20 - 14 = 6$입니다. $t' = -5 + 6 = 1$이고
$$
\begin{aligned}
X' &= -(7, 1) + 6(1, 0) \\
&= (-1, -1)
\end{aligned}
$$
입니다. $x - y = \left(\dfrac{2}{5}, \dfrac{1}{5}\right)$에서 $q(x - y) = \dfrac{1}{5}$이므로 $t' = 5 \cdot \dfrac{1}{5}$이라는 (iii)도 맞습니다.
:::

:::example[세 제곱의 합 5]
$\left(\dfrac{10}{7}, \dfrac{9}{7}, \dfrac{8}{7}\right)$의 제곱의 합은 $\dfrac{100 + 81 + 64}{49} = 5$입니다. $X = (10, 9, 8)$, $t = 7$이고 반올림하면 $y = (1, 1, 1)$입니다. $a = 3 - 5 = -2$, $B = 70 - 54 = 16$, $t' = -14 + 16 = 2$이고
$$
\begin{aligned}
X' &= -2(10, 9, 8) \\
&\quad + 16(1, 1, 1) \\
&= (-4, -2, 0)
\end{aligned}
$$
입니다. $\dfrac{1}{2}X' = (-2, -1, 0)$은 정수점이고 $4 + 1 + 0 = 5$입니다. $t'$이 $1$이 아니어도 정수점일 수 있습니다.
:::

:::counterexample[차에서의 값이 0 이 되는 x² − y²]
$A = \operatorname{diag}(1, -1)$이면 $q(x) = x_1^2 - x_2^2$입니다. 반올림한 차에서 $|q|$는 $\dfrac{1}{4}$ 이하이므로 (나)에서 $1$보다 작다는 쪽은 늘 맞출 수 있습니다. 그런데 $q\left(\dfrac{3}{2}, \dfrac{1}{2}\right) = 2$이지만 두 정수의 제곱의 차는 $2$가 될 수 없습니다. 제곱을 $4$로 나눈 나머지는 $0$이나 $1$이기 때문입니다. 어긋나는 곳은 $0 < |q(x - y)|$입니다. $x = \left(\dfrac{3}{2}, \dfrac{1}{2}\right)$에서 $x - y$의 두 좌표는 홀수의 절반이고, 홀수의 제곱을 $8$로 나눈 나머지는 $1$이므로 $q(x - y)$는 언제나 짝수입니다. 절댓값이 $1$보다 작으면 $0$일 수밖에 없습니다.
:::

:::counterexample[1 보다 작다를 1 이하로 바꾼 (나)]
$n = 1$이고 $q(x) = 4x_1^2$이라 합시다. 반올림한 차에서 $q$의 값은 $1$ 이하이고, $x$가 정수가 아니면 $0$보다 큽니다. $q\left(\dfrac{1}{2}\right) = 1$이지만 $4z^2 = 1$인 정수 $z$는 없습니다. $x = \dfrac{1}{2}$에서는 어떤 정수 $y$를 잡아도 $q(x - y)$가 홀수의 제곱이라 $1$보다 작아지지 않습니다.
:::

:::counterexample[유리수 네 개의 제곱의 합]
$n = 4$이고 $q(x) = x_1^2 + x_2^2 + x_3^2 + x_4^2$이면 $x = \left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}\right)$에서 (나)가 깨집니다. 정수점 $y$를 어떻게 잡아도 $x - y$의 네 좌표의 절댓값이 $\dfrac{1}{2}$ 이상이므로 $q(x - y) \ge 1$입니다. (4)를 $n = 4$로 넓히려면 이 증명과 다른 근거가 필요합니다. (3)의 가정이 깨졌다는 것만으로 결론이 거짓이라고 말할 수는 없습니다.
:::

## 역사와 맥락

이 논법은 L. Aubry 가 1912년에 발표한 글에 있었으나 오래 잊혔고, 1960년대에 Davenport 와 Cassels 가 다시 찾아냈습니다. 두 사람은 이 결과를 발표하지 않았고, Serre 의 책에 실리면서 널리 알려졌습니다(Clark, p.2). 그래서 오브리의 이름을 앞에 붙여 부르기도 합니다.

## 확인 질문

:::check[(4)에서 $n = 1$인 경우는 어떤 사실입니까?]
정수 $e$가 유리수의 제곱이면 정수의 제곱이라는 것입니다. 예를 들어 $7$은 정수의 제곱이 아니므로 유리수의 제곱도 아닙니다. 곧 $\sqrt{7}$은 무리수입니다.
:::

:::check[x² + xy + y² 에도 (3)을 쓸 수 있습니까?]
쓸 수 있습니다. 대칭행렬의 성분은 $a_{1,1} = a_{2,2} = 1$, $a_{1,2} = a_{2,1} = \dfrac{1}{2}$입니다. 정수가 아닌 성분이 있지만 정수점에서의 값은 정수이므로 (가)가 성립합니다. 반올림한 차 $(u, v)$에서는 $|u|, |v| \le \dfrac{1}{2}$이므로 $|u^2 + uv + v^2| \le \dfrac{3}{4}$입니다. 이 값은 $\left(u + \dfrac{v}{2}\right)^2 + \dfrac{3}{4}v^2$과 같으므로 $(u, v) \ne (0, 0)$이면 $0$보다 크고, (나)도 성립합니다.
:::
