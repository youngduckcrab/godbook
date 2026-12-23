---
title: 롬베르크 적분법
title_en: Romberg Integration
aliases: [롬베르크 적분법, 리처드슨 외삽, 롬베르크 표, Romberg integration, Romberg's method, Richardson extrapolation]
kind: theorem
field: numerical-analysis
msc: ["65D30", "65B05"]
level: undergrad
summary: "칸의 수를 배로 늘려 가며 셈한 사다리꼴 공식의 값들을 정해진 비율로 섞어 롬베르크 표를 만든다. 오일러–매클로린 공식으로 한 번 섞을 때마다 오차의 전개에서 가장 낮은 거듭제곱이 지워짐을 보이고, 함수가 충분히 미분가능하면 k 번 섞은 값의 오차가 칸의 길이의 2k + 2 제곱에 비례해 눌린다는 것을 증명한다. 첫 번째로 섞은 값은 심프슨 공식이고, 적분가능하기만 하면 표의 모든 열이 적분으로 수렴한다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, mathematical-induction, recursion-theorem, finite-sum-of-reals, linearity-and-order-of-finite-sums, factorial-from-zero, limit-of-sequence, limit-of-sum-and-product, subsequence, higher-derivative, rules-for-higher-derivatives-of-real-functions, riemann-integral, polynomial-function, interpolatory-quadrature, trapezoidal-and-simpson-rules, bernoulli-polynomials, euler-maclaurin-formula]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Romberg Integration 절, diff_int.tex:1197–1286; Richardson Extrapolation 절, diff_int.tex:172–540; Exercises 절, diff_int.tex:2465–2683, 3006–3237"
    checked: original
    note: "사다리꼴 공식에 리처드슨 외삽을 쓴 것으로 정하고, 칸의 수를 배로 늘릴 때 앞의 값을 다시 쓰는 식을 적는다. 연속함수에서 섞는 횟수를 정해 두고 칸을 늘리면 적분으로 수렴한다는 정리를 귀납으로 증명하고, 이 항목의 (4)는 적분가능한 함수에서 같은 귀납을 쓴다. 연습문제(3206행)가 표의 둘째 열이 심프슨 공식이라는 (2)이다. 외삽의 오차는 앞의 절의 일반론을 가리키고, 사다리꼴 공식이 그 가정을 만족한다는 것은 베르누이 다항식의 절에서 보인다. 1214–1236행이 확인 질문 '칸의 수를 배로 늘릴 때 사다리꼴 공식의 값을 처음부터 다시 셈해야 하는가?'의 답에 있는 식이다. 1240행부터는 연속이기만 한 함수에도 쓸 수 있다고 적는다. 3006–3204행의 연습문제는 롬베르크 표를 셈한다."
  - ref: vaes-numerical-analysis
    loc: "Richardson extrapolation and Romberg's method 절, notes/mainmatter/numerical_integration.typ:535–724; Exercises 절, 1097–1100"
    checked: original
    note: "롬베르크 방법을 h 의 짝수 거듭제곱으로 전개되는 어림값에 외삽을 되풀이하는 것으로 설명하고, 그 전개를 칸마다의 테일러 전개로 보인다. 그 증명에서 h 의 거듭제곱에 곱해진 수는 칸마다의 도함수의 값의 합이라 h 에 따라 달라지는데, 출처는 이것을 상수로 적는다. 이 항목은 끝점에서의 도함수로 적은 오일러–매클로린 공식을 쓴다. 출처가 적은 합성 사다리꼴 공식의 식에는 h/2 가 빠져 있고 마지막 값에 2 가 곱해져 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수, $N$은 자연수, $f : [a, b] \to \mathbb{R}$는 함수이고 $\operatorname{Trap}_M(f)$와 $\operatorname{Simp}_{2M}(f)$는 [[trapezoidal-and-simpson-rules|사다리꼴 공식과 심프슨 공식]]의 값이다. $0$ 이상인 정수 $j$에 대하여
$$
h_j = \frac{b - a}{2^jN}
$$
로 둔다.

**롬베르크 표.** $0 \le k \le j$인 정수 $j$, $k$에 대하여 실수 $\operatorname{Rom}_{j,k}(f)$를 다음과 같이 $k$에 대해 재귀적으로 정한다.
$$
\begin{gathered}
\operatorname{Rom}_{j,0} = \operatorname{Trap}_{2^jN}(f), \\
\operatorname{Rom}_{j,k} = \frac{4^k\operatorname{Rom}_{j,k-1} - \operatorname{Rom}_{j-1,k-1}}{4^k - 1} \\
(1 \le k \le j)
\end{gathered}
$$
이 수들을 $N$칸에서 시작한 $f$의 **롬베르크 표**(Romberg table)라 하고, 분명하면 $(f)$를 뺀다. $\operatorname{Rom}_{j,k}$를 셈하는 데 쓰는 $f$의 값은 $[a, b]$의 $2^jN$등분점 $2^jN + 1$개에서의 값이다. 다음이 성립한다. $k$는 $0$ 이상인 정수이다.

1. (**오차**) $f$가 $2k + 2$번 연속미분가능하고 $[a, b]$의 모든 점에서 $|f^{(2k+2)}| \le K$이면, $j \ge k$인 모든 정수 $j$에서
   $$
   \begin{aligned}
   &\Bigl|\operatorname{Rom}_{j,k} - \int_a^b f\Bigr| \\
   &\quad \le C_k(b - a)K\,h_j^{2k+2}
   \end{aligned}
   $$
   이다. 여기서 $C_k$는 $k$만으로 정해지는 양수
   $$
   C_k = \frac{4}{(2\pi)^{2k+2}} \prod_{q=1}^{k} \frac{4^{k+1} + 4^q}{4^q - 1}
   $$
   이다. $k = 0$이면 곱은 $1$로 읽는다.
2. (첫 번째로 섞은 값) $j \ge 1$이면 $\operatorname{Rom}_{j,1} = \operatorname{Simp}_{2^jN}(f)$이다.
3. (정확한 차수) $f$가 $\mathcal{P}_{2k+1}$의 원소를 $[a, b]$로 제한한 것이면 $j \ge k$인 모든 $j$에서 $\operatorname{Rom}_{j,k} = \int_a^b f$이다.
4. (적분가능한 함수) $f$가 리만 적분가능하면, 각 $k$에서 $i$번째 항이 $\operatorname{Rom}_{k+i,k}$인 수열은 $\int_a^b f$로 수렴한다.
5. (다섯 점) $N = 1$이면 $\operatorname{Rom}_{2,2}$는 [[interpolatory-quadrature|보간 구적과 뉴턴–코츠 공식]]의 (3)의 $n = 4$인 공식의 값이다. 곧 $r = (b - a)/4$이면
   $$
   \begin{aligned}
   &\operatorname{Rom}_{2,2} = \frac{2r}{45}\bigl(7f(a) \\
   &\quad + 32f(a + r) + 12f(a + 2r) \\
   &\quad + 32f(a + 3r) + 7f(b)\bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $a < b$, $N \ge 1$, $f : [a, b] \to \mathbb{R}$ and $h_j = (b - a)/(2^jN)$. The **Romberg table** of $f$ starting from $N$ panels is given by $\operatorname{Rom}_{j,0} = \operatorname{Trap}_{2^jN}(f)$ and $\operatorname{Rom}_{j,k} = \frac{4^k\operatorname{Rom}_{j,k-1} - \operatorname{Rom}_{j-1,k-1}}{4^k - 1}$ for $1 \le k \le j$. The entry $\operatorname{Rom}_{j,k}$ uses the $2^jN + 1$ values of $f$ at the points dividing $[a, b]$ into $2^jN$ equal parts.

1. (**Error**) If $f$ is $2k + 2$ times continuously differentiable with $|f^{(2k+2)}| \le K$, then $|\operatorname{Rom}_{j,k} - \int_a^b f| \le C_k(b - a)K h_j^{2k+2}$ for all $j \ge k$, where $C_k = \frac{4}{(2\pi)^{2k+2}}\prod_{q=1}^{k}\frac{4^{k+1} + 4^q}{4^q - 1}$ depends only on $k$.
2. $\operatorname{Rom}_{j,1} = \operatorname{Simp}_{2^jN}(f)$ for $j \ge 1$.
3. If $f$ is the restriction of an element of $\mathcal{P}_{2k+1}$, then $\operatorname{Rom}_{j,k} = \int_a^b f$ for all $j \ge k$.
4. If $f$ is Riemann integrable, then for each $k$ the sequence whose $i$-th term is $\operatorname{Rom}_{k+i,k}$ converges to $\int_a^b f$.
5. For $N = 1$, $\operatorname{Rom}_{2,2}$ is the value of the five-point closed Newton–Cotes formula: with $r = (b - a)/4$, $\operatorname{Rom}_{2,2} = \frac{2r}{45}(7f(a) + 32f(a + r) + 12f(a + 2r) + 32f(a + 3r) + 7f(b))$.
:::

## 직관

사다리꼴 공식의 값을 $h$의 함수로 보면 $\int_a^b f + c_1h^2 + c_2h^4 + \cdots$ 꼴이고, $c_1$, $c_2$, …은 $h$와 상관없습니다. $c_1$이 얼마인지 몰라도 지울 수 있습니다. $h$를 반으로 줄이면 $c_1h^2$은 정확히 $1/4$이 되므로, 새 값의 네 배에서 옛 값을 빼면 이 항이 사라집니다. 적분은 세 배로 남으므로 $3$으로 나눕니다.

이제 $h^4$이 가장 낮은 거듭제곱입니다. 이번에는 $16$배에서 빼고 $15$로 나눕니다. 표의 한 줄 아래로 갈 때마다 칸의 수가 배가 되고, 한 칸 오른쪽으로 갈 때마다 거듭제곱 하나가 지워집니다.

도함수를 하나도 셈하지 않는다는 것이 끝점의 도함수로 고치는 방법과 다른 점입니다. 대신 (1)의 부등식은 $f$가 그만큼 미분가능할 때만 성립합니다. 적분가능하기만 한 함수에서는 (4)의 수렴만 말할 수 있고, 얼마나 가까운지는 따로 따져야 합니다.

## 증명

:::idea
오일러–매클로린 공식으로 모든 $j$에서 같은 상수 $c_1, \dots, c_k$를 쓴 전개를 얻습니다. $q$번째로 섞는 식이 $h_j^{2q}$이 든 항을 지우고, 나머지항은 정해진 배수보다 커지지 않는다는 것을 $q$에 대한 귀납으로 보입니다.
:::

:::hint
$h_{j-1} = 2h_j$이므로 $h_{j-1}^{2i} = 4^ih_j^{2i}$입니다. 섞는 식에서 $h_j^{2i}$에 곱해지는 수가 $\frac{4^q - 4^i}{4^q - 1}$배가 되는 것을 확인하세요.
:::

:::proof
$I = \int_a^b f$로 쓴다.

**1의 증명.** $f$가 $2k + 2$번 연속미분가능하다고 하자. [[euler-maclaurin-formula|오일러–매클로린 공식]]을 $m = k + 1$과 $2^jN$칸에 쓰면, $0$ 이상인 모든 정수 $j$에서
$$
\operatorname{Rom}_{j,0} = I + \sum_{i=1}^{k} c_ih_j^{2i} + E_{j,0}
$$
이다. 여기서 $c_i = \frac{\operatorname{Ber}_{2i}(0)}{(2i)!}\bigl(f^{(2i-1)}(b) - f^{(2i-1)}(a)\bigr)$는 $j$와 상관없는 수이고, 그 (2)에 의해
$$
\begin{gathered}
|E_{j,0}| \le D_0h_j^{2k+2}, \\
D_0 = \frac{4(b - a)K}{(2\pi)^{2k+2}}
\end{gathered}
$$
이다.

$0 \le q \le k$인 모든 정수 $q$에서 다음을 귀납으로 보인다: $j$와 상관없는 실수 $c_{i,q}$($q + 1 \le i \le k$)와 $D_q \ge 0$이 있어, $j \ge q$인 모든 $j$에서
$$
\begin{aligned}
&\operatorname{Rom}_{j,q} = I + \sum_{i=q+1}^{k} c_{i,q}h_j^{2i} + E_{j,q}, \\
&|E_{j,q}| \le D_qh_j^{2k+2}
\end{aligned}
$$
이다. $q = 0$은 위의 식이고 $c_{i,0} = c_i$이다. $1 \le q \le k$이고 $q - 1$에서 성립한다고 하자. $j \ge q$이면 $j - 1 \ge q - 1$이므로 $j$와 $j - 1$에 귀납 가정을 쓸 수 있다. $h_{j-1} = 2h_j$이므로
$$
\begin{aligned}
&\operatorname{Rom}_{j,q} = \frac{4^qI - I}{4^q - 1} \\
&\quad + \sum_{i=q}^{k} \frac{4^q - 4^i}{4^q - 1}\,c_{i,q-1}h_j^{2i} \\
&\quad + \frac{4^qE_{j,q-1} - E_{j-1,q-1}}{4^q - 1}
\end{aligned}
$$
이다. $i = q$인 항은 $0$이다. $c_{i,q} = \frac{4^q - 4^i}{4^q - 1}c_{i,q-1}$로 두고 마지막 항을 $E_{j,q}$라 하면, $h_{j-1}^{2k+2} = 4^{k+1}h_j^{2k+2}$이므로
$$
|E_{j,q}| \le \frac{4^q + 4^{k+1}}{4^q - 1}\,D_{q-1}h_j^{2k+2}
$$
이다. $D_q = \frac{4^{k+1} + 4^q}{4^q - 1}D_{q-1}$로 두면 귀납이 끝난다.

$q = k$에서 합은 빈 합이므로 $|\operatorname{Rom}_{j,k} - I| \le D_kh_j^{2k+2}$이고, $D_k = C_k(b - a)K$이다.

**2의 증명.** $M = 2^{j-1}N$으로 두면 $\operatorname{Rom}_{j,1} = \frac{1}{3}\bigl(4\operatorname{Trap}_{2M}(f) - \operatorname{Trap}_M(f)\bigr)$이고, 사다리꼴 공식, 중점 공식, 심프슨 공식의 (3)에 의해 이것은 $\operatorname{Simp}_{2M}(f) = \operatorname{Simp}_{2^jN}(f)$이다.

**3의 증명.** $f^{(2k+2)} = 0$이므로 (1)에서 $K = 0$으로 둘 수 있다.

**4의 증명.** $k$에 대한 귀납으로 보인다. $k = 0$이면 $\operatorname{Trap}_M(f)$가 $M$번째 항인 수열은 $I$로 수렴하고(사다리꼴 공식, 중점 공식, 심프슨 공식의 (4)), $\operatorname{Rom}_{i,0}$이 $i$번째 항인 수열은 그 [[subsequence|부분수열]]이다. $k \ge 1$이고 $k - 1$에서 성립한다고 하자. $\operatorname{Rom}_{k+i,k-1}$이 $i$번째 항인 수열과 $\operatorname{Rom}_{k+i-1,k-1}$이 $i$번째 항인 수열은 모두 $I$로 수렴한다. 뒤의 것은 귀납 가정의 수열이고 앞의 것은 그 첫 항을 뺀 것이다. 따라서 [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 $\operatorname{Rom}_{k+i,k}$는 $\frac{4^kI - I}{4^k - 1} = I$로 수렴한다.

**5의 증명.** $N = 1$이면 $\operatorname{Rom}_{2,2}$는 다섯 점 $a + ir$($0 \le i \le 4$)에서의 $f$의 값에 $f$와 상관없는 수를 곱해 더한 것이고, (3)에 의해 $\mathcal{P}_5$, 따라서 $\mathcal{P}_4$의 모든 원소에서 정확하다. 보간 구적과 뉴턴–코츠 공식의 (1)에 의해 그 수는 다섯 점의 무게이고, 같은 항목의 (3)이 그 무게를 준다.
:::

## 예시와 반례

:::example[다섯제곱 함수의 롬베르크 표]
$[0, 1]$에서 $f(x) = x^5$이고 $N = 1$이라 합니다. $\operatorname{Trap}_1 = \frac{1}{2}$, $\operatorname{Trap}_2 = \frac{17}{64}$, $\operatorname{Trap}_4 = \frac{197}{1024}$입니다. 한 번 섞으면 $\operatorname{Rom}_{1,1} = \frac{1}{3}\bigl(\frac{68}{64} - \frac{1}{2}\bigr) = \frac{3}{16}$, $\operatorname{Rom}_{2,1} = \frac{1}{3}\bigl(\frac{788}{1024} - \frac{17}{64}\bigr) = \frac{43}{256}$이고, 두 번 섞으면 $\operatorname{Rom}_{2,2} = \frac{1}{15}\bigl(\frac{43}{16} - \frac{3}{16}\bigr) = \frac{1}{6}$입니다. (3)이 말하는 대로 $\int_0^1 x^5\,dx$와 같습니다.
:::

:::example[아홉 점에서 세 번 섞은 값의 무게]
$N = 1$이고 $j = k = 3$이면 아홉 점을 씁니다. $r = (b - a)/8$이라 할 때 값에 곱하는 수는 차례로 $\frac{4r}{2835}$의 $217$, $1024$, $352$, $1024$, $436$, $1024$, $352$, $1024$, $217$배로 모두 양수입니다. 같은 아홉 점의 닫힌 뉴턴–코츠 공식에는 음수인 무게가 있었으므로 두 공식은 다릅니다. $[0, 1]$에서 $f(x) = \bigl(x - \frac{1}{2}\bigr)^8$이면 뉴턴–코츠 공식은 정확하고 이 공식은 정확하지 않습니다.
:::

:::counterexample[도함수가 끊어지는 함수에서 섞기]
$[0, 1]$에서 $f(x) = \bigl|x - \frac{1}{2}\bigr|$이고 $N = 1$이면 $\operatorname{Trap}_1 = \frac{1}{2}$이고, $\operatorname{Trap}_2 = \operatorname{Trap}_4 = \frac{1}{4}$는 적분과 같습니다. $\operatorname{Rom}_{1,1} = \frac{1}{6}$, $\operatorname{Rom}_{2,1} = \frac{1}{4}$, $\operatorname{Rom}_{2,2} = \frac{1}{15}\bigl(4 - \frac{1}{6}\bigr) = \frac{23}{90}$입니다. 정확한 값을 섞었는데 정확하지 않은 값이 나왔습니다. $f$가 $\frac{1}{2}$에서 미분가능하지 않아 (1)의 가정이 깨졌습니다.
:::

## 확인 질문

:::check[칸의 수를 배로 늘릴 때 사다리꼴 공식의 값을 처음부터 다시 셈해야 하는가?]
그렇지 않습니다. 사다리꼴 공식, 중점 공식, 심프슨 공식의 (3)의 첫 식에 의해 $\operatorname{Trap}_{2M} = \frac{1}{2}(\operatorname{Trap}_M + \operatorname{Mid}_M)$이므로, 앞의 값을 그대로 쓰고 새로 생긴 가운데 점 $M$개에서만 함수의 값을 셈하면 됩니다.
:::

:::check[두 번 연속미분가능한 함수에서 첫 번째로 섞은 값의 오차에 대해 무엇을 말할 수 있는가?]
(1)은 $k = 1$에서 네 번 연속미분가능하다고 가정하므로 쓸 수 없습니다. $\operatorname{Rom}_{j,1}$은 $\frac{4}{3}\operatorname{Trap}_{2M}$에서 $\frac{1}{3}\operatorname{Trap}_M$을 뺀 것이므로, $|f''| \le K$이고 $h_j$가 $2M$칸의 길이이면 오차는 $\frac{(b - a)K}{12}\bigl(\frac{4}{3}h_j^2 + \frac{1}{3} \cdot 4h_j^2\bigr) = \frac{2(b - a)K}{9}h_j^2$ 이하라고만 말할 수 있습니다.
:::
