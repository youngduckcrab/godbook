---
title: 튜링 불안정성의 판정
title_en: A Criterion for Turing Instability
aliases: [튜링 불안정성, 확산이 일으키는 불안정, Turing instability, diffusion-driven instability]
kind: theorem
field: mathematical-biology
msc: ["92C15", "35B36", "34D20"]
level: undergrad
proof: full
summary: "특성다항식의 근의 실수부가 모두 음수인 2차 행렬에서 양수인 대각행렬의 배수를 빼면 안정이 깨질 수 있다. 그런 일이 생기는 것을 튜링 불안정성이라 하고, 두 확산계수와 행렬의 성분으로 쓴 부등식 하나로 판정한다. 부등식이 성립하면 깨지는 배수는 열린구간을 이루고, 등호이면 한 점에서 0인 고윳값이 생길 뿐이다."
requires: [matrix, trace, determinant, eigenvalue-and-eigenvector, characteristic-polynomial, complex-number, complex-field, complex-roots-of-characteristic-polynomial, stability-of-planar-linear-systems, real-number-arithmetic, order-properties-of-reals, square-root-exists, interval]
sources:
  - ref: krause-et-al-turing-systems
    loc: "2절 (a) 식 (2.1)–(2.5)와 그 뒤의 조건 (pp.3–4), 2절 (b) 식 (2.6), (2.7)과 그 뒤의 문장 (p.6)"
    checked: original
    note: "식 (2.5)의 λ 가 이 항목의 행렬 J − ρD 의 근이다. 출처는 두 물질일 때 두 확산계수가 달라야 한다는 것과 부호에 관한 조건을 적으며((3)에 해당한다), 넓은 영역에서는 불안정성이 생기는 매개변수의 범위가 부등식 네 개로 정해진다고 말하고 유도는 다른 책을 가리킨다. 물질이 m개인 경우는 p.6 에서 다룬다. 이 항목은 두 물질만 다루고, 판정식과 등호의 경우, (4)의 경계값을 직접 계산한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$$
J = \begin{pmatrix} a_{1,1} & a_{1,2} \\ a_{2,1} & a_{2,2} \end{pmatrix}
$$
는 $2 \times 2$ [[matrix|실행렬]]이고 $\operatorname{tr} J < 0$, $0 < \det J$라 하자. $d_1$, $d_2$는 양수이고 $D = \operatorname{diag}(d_1, d_2)$는 대각성분이 차례로 $d_1$, $d_2$인 대각행렬이다. $\operatorname{tr}$은 [[trace|대각합]], $\det$는 [[determinant|행렬식]], $\sqrt{\ }$는 [[square-root-exists|제곱근의 존재]]의 것이다. "특성다항식의 복소수 근"은 [[complex-roots-of-characteristic-polynomial|특성다항식의 복소수 근]]의 것이고, 이 항목에서 줄여서 **근**이라 한다. $0$ 이상인 실수 $\rho$에 대하여
$$
\begin{aligned}
J_\rho &= J - \rho D \\
&= \begin{pmatrix} a_{1,1} - \rho d_1 & a_{1,2} \\ a_{2,1} & a_{2,2} - \rho d_2 \end{pmatrix}
\end{aligned}
$$
로 쓴다. [[stability-of-planar-linear-systems|평면 선형 연립 방정식의 점근 안정 판정]]의 (1)에 의해 $J_0 = J$의 근의 실수부는 모두 음수이다.

**튜링 불안정성.** 어떤 양수 $\rho$에서 $J_\rho$가 실수부가 양수인 근을 가지면, 순서쌍 $(J, D)$에 **튜링 불안정성**(Turing instability)이 있다고 한다.

$$
\begin{aligned}
\sigma &= a_{1,1}d_2 + a_{2,2}d_1, \\
\Delta &= \sigma^2 - 4d_1d_2\det J
\end{aligned}
$$
라 하자. 다음이 성립한다.

1. (부호만 보면 된다) $\rho$가 $0$ 이상이면 $\operatorname{tr} J_\rho < 0$이고
   $$
   \det J_\rho = d_1d_2\rho^2 - \sigma\rho + \det J
   $$
   이다. 또 다음과 같다.
   - (i) $0 < \det J_\rho$이면 $J_\rho$의 근의 실수부는 모두 음수이다.
   - (ii) $\det J_\rho = 0$이면 $J_\rho$의 근은 $0$과 음수 $\operatorname{tr} J_\rho$이다.
   - (iii) $\det J_\rho < 0$이면 $J_\rho$는 양수인 고윳값 하나와 음수인 고윳값 하나를 갖는다.
2. (판정) $(J, D)$에 튜링 불안정성이 있는 것은 정확히
   $$
   \sigma > 2\sqrt{d_1d_2\det J}
   $$
   일 때이다.
   - (i) 이 부등식이 성립하면 $0 < \Delta$이고, $\rho_- = (\sigma - \sqrt{\Delta})/(2d_1d_2)$와 $\rho_+ = (\sigma + \sqrt{\Delta})/(2d_1d_2)$에 대하여 $0 < \rho_- < \rho_+$이다. $0$ 이상인 $\rho$에서, $J_\rho$가 실수부가 양수인 근을 갖는 것은 정확히 $\rho_- < \rho < \rho_+$일 때이다. $\rho = \rho_-$이거나 $\rho = \rho_+$이면 (1)의 (ii)이고, 나머지 $\rho$에서는 근의 실수부가 모두 음수이다.
   - (ii) $\sigma = 2\sqrt{d_1d_2\det J}$이면 $\rho_* = \sigma/(2d_1d_2)$은 양수이고 $\det J_\rho = d_1d_2(\rho - \rho_*)^2$이다. $\rho = \rho_*$이면 (1)의 (ii)이고, 나머지 $0$ 이상인 $\rho$에서는 근의 실수부가 모두 음수이다.
   - (iii) $\sigma < 2\sqrt{d_1d_2\det J}$이면 $0$ 이상인 모든 $\rho$에서 근의 실수부가 모두 음수이다.
3. (부호와 확산계수의 조건) $(J, D)$에 튜링 불안정성이 있으면 $a_{1,1}a_{2,2} < 0$이고 $a_{1,2}a_{2,1} < 0$이며 $d_1 \ne d_2$이다. 더 자세히, $0 < a_{1,1}$이면 $d_1 < d_2$이고 $0 < a_{2,2}$이면 $d_2 < d_1$이다.
4. (확산계수의 비)
   - (i) $0 < a_{1,1}$이라 하자. 그러면 $a_{2,2} < 0$이고 $a_{1,2}a_{2,1} < 0$이다. $(J, D)$에 튜링 불안정성이 있는 것은 정확히
     $$
     \frac{d_2}{d_1} > \left(\frac{\sqrt{\det J} + \sqrt{-a_{1,2}a_{2,1}}}{a_{1,1}}\right)^{2}
     $$
     일 때이고, (2)의 (ii)가 되는 것은 정확히 두 쪽이 같을 때이다.
   - (ii) $0 < a_{2,2}$이면 첨자 $1$과 $2$를 모두 맞바꾼 말이 성립한다.
   - (iii) $a_{1,1} \le 0$이고 $a_{2,2} \le 0$이면, 어떤 양수 $d_1$, $d_2$에서도 튜링 불안정성이 없다.
:::

:::english
Let
$$
J = \begin{pmatrix} a_{1,1} & a_{1,2} \\ a_{2,1} & a_{2,2} \end{pmatrix}
$$
be a $2 \times 2$ real matrix with $\operatorname{tr} J < 0$ and $0 < \det J$. Let $d_1$, $d_2$ be positive and let $D = \operatorname{diag}(d_1, d_2)$ be the diagonal matrix with diagonal entries $d_1$, $d_2$. Here $\operatorname{tr}$ is the trace, $\det$ the determinant and $\sqrt{\ }$ the square root. The complex roots of the characteristic polynomial are simply called **roots** in this item. For real $\rho \ge 0$ write
$$
\begin{aligned}
J_\rho &= J - \rho D \\
&= \begin{pmatrix} a_{1,1} - \rho d_1 & a_{1,2} \\ a_{2,1} & a_{2,2} - \rho d_2 \end{pmatrix}.
\end{aligned}
$$
By (1) of the criterion for planar linear systems, all roots of $J_0 = J$ have negative real part.

**Turing instability.** If for some positive $\rho$ the matrix $J_\rho$ has a root with positive real part, we say that the pair $(J, D)$ has a **Turing instability**.

Put
$$
\begin{aligned}
\sigma &= a_{1,1}d_2 + a_{2,2}d_1, \\
\Delta &= \sigma^2 - 4d_1d_2\det J.
\end{aligned}
$$
The following hold.

1. (Only a sign matters) If $\rho \ge 0$, then $\operatorname{tr} J_\rho < 0$ and
   $$
   \det J_\rho = d_1d_2\rho^2 - \sigma\rho + \det J.
   $$
   Moreover:
   - (i) If $0 < \det J_\rho$, then all roots of $J_\rho$ have negative real part.
   - (ii) If $\det J_\rho = 0$, then the roots of $J_\rho$ are $0$ and the negative number $\operatorname{tr} J_\rho$.
   - (iii) If $\det J_\rho < 0$, then $J_\rho$ has one positive and one negative eigenvalue.
2. (The criterion) The pair $(J, D)$ has a Turing instability if and only if
   $$
   \sigma > 2\sqrt{d_1d_2\det J}.
   $$
   - (i) If this inequality holds, then $0 < \Delta$, and $\rho_- = (\sigma - \sqrt{\Delta})/(2d_1d_2)$ and $\rho_+ = (\sigma + \sqrt{\Delta})/(2d_1d_2)$ satisfy $0 < \rho_- < \rho_+$. For $\rho \ge 0$, the matrix $J_\rho$ has a root with positive real part if and only if $\rho_- < \rho < \rho_+$. If $\rho = \rho_-$ or $\rho = \rho_+$ we are in case (1)(ii), and for all other $\rho$ all roots have negative real part.
   - (ii) If $\sigma = 2\sqrt{d_1d_2\det J}$, then $\rho_* = \sigma/(2d_1d_2)$ is positive and $\det J_\rho = d_1d_2(\rho - \rho_*)^2$. If $\rho = \rho_*$ we are in case (1)(ii), and for all other $\rho \ge 0$ all roots have negative real part.
   - (iii) If $\sigma < 2\sqrt{d_1d_2\det J}$, then for all $\rho \ge 0$ all roots have negative real part.
3. (Conditions on signs and diffusion coefficients) If $(J, D)$ has a Turing instability, then $a_{1,1}a_{2,2} < 0$, $a_{1,2}a_{2,1} < 0$ and $d_1 \ne d_2$. More precisely, if $0 < a_{1,1}$ then $d_1 < d_2$, and if $0 < a_{2,2}$ then $d_2 < d_1$.
4. (The ratio of the diffusion coefficients)
   - (i) Let $0 < a_{1,1}$. Then $a_{2,2} < 0$ and $a_{1,2}a_{2,1} < 0$. The pair $(J, D)$ has a Turing instability if and only if
     $$
     \frac{d_2}{d_1} > \left(\frac{\sqrt{\det J} + \sqrt{-a_{1,2}a_{2,1}}}{a_{1,1}}\right)^{2},
     $$
     and case (2)(ii) occurs if and only if the two sides are equal.
   - (ii) If $0 < a_{2,2}$, the statement with the indices $1$ and $2$ interchanged throughout holds.
   - (iii) If $a_{1,1} \le 0$ and $a_{2,2} \le 0$, then there is no Turing instability for any positive $d_1$, $d_2$.
:::

## 직관

확산은 차이를 고르게 만듭니다. 그래서 $J$가 안정인데 거기에 $-\rho D$를 더하면 더 안정해질 것 같습니다. 두 확산계수가 같으면 정말 그렇습니다. $J_\rho$의 근이 모두 $\rho d$만큼 왼쪽으로 옮겨질 뿐입니다.

두 확산계수가 다르면 사정이 달라집니다. $0 < a_{1,1}$이면 첫째 물질은 혼자 두면 스스로 늘어납니다. $J$가 안정인 까닭은 둘째 물질이 그것을 눌러 주기 때문입니다. 둘째 물질이 훨씬 빨리 퍼지면 $a_{2,2} - \rho d_2$가 아주 큰 음수가 되어, 둘째 물질의 몫이 거의 사라집니다. 누르는 쪽이 없어지니 첫째 물질이 늘어납니다.

너무 잘게 나뉜 차이, 곧 $\rho$가 큰 경우에는 첫째 물질의 확산 $\rho d_1$도 커져서 다시 눌립니다. $\rho$가 아주 작으면 처음의 $J$와 거의 같습니다. 그래서 깨지는 일은 가운데의 구간에서만 생깁니다. 식으로는 아래로 볼록한 이차식 $\det J_\rho$가 $0$ 아래로 내려가는 구간입니다.

## 증명

:::idea
대각합은 $\rho$가 커지면 더 작아지므로 안정이 깨질 길은 행렬식이 음수가 되는 것뿐이다. 행렬식은 $\rho$의 이차식이므로 완전제곱으로 고쳐 부호를 읽는다.
:::

:::hint
(4)에서 $s = \sqrt{d_2/d_1}$로 두면 판정의 부등식은 $a_{1,1}s^2 - 2s\sqrt{\det J} + a_{2,2} > 0$이 된다.
:::

:::proof
**(1)** $\operatorname{tr} J_\rho = \operatorname{tr} J - \rho(d_1 + d_2) \le \operatorname{tr} J < 0$이다. 행렬식은
$$
\begin{aligned}
\det J_\rho &= (a_{1,1} - \rho d_1)(a_{2,2} - \rho d_2) \\
&\quad - a_{1,2}a_{2,1}
\end{aligned}
$$
이고 전개하면 진술의 식이다. (i)은 평면 선형 연립 방정식의 점근 안정 판정의 (1)이고 (iii)은 그 (2)이다. (ii) 특성다항식의 복소수 근의 (3)에 의해 두 근의 곱은 $0$이고 합은 $\operatorname{tr} J_\rho$이므로, 한 근은 $0$이고 다른 근은 $\operatorname{tr} J_\rho$이다.

**(2)** (1)에 의해 $J_\rho$가 실수부가 양수인 근을 갖는 것은 정확히 $\det J_\rho < 0$일 때이다. $\eta = \sqrt{d_1d_2\det J}$라 하면 $0 < \eta$이고 $\Delta = (\sigma - 2\eta)(\sigma + 2\eta)$이다. $\sigma$를 세 경우로 나눈다.

(i) $\sigma > 2\eta$이면 $0 < \Delta$이고
$$
\begin{aligned}
\rho_- + \rho_+ &= \frac{\sigma}{d_1d_2}, \\
\rho_-\rho_+ &= \frac{\sigma^2 - \Delta}{4(d_1d_2)^2} = \frac{\det J}{d_1d_2}
\end{aligned}
$$
이므로 $\det J_\rho = d_1d_2(\rho - \rho_-)(\rho - \rho_+)$이다. $\rho_- < \rho_+$이고 합과 곱이 모두 양수이므로 둘 다 양수이다. 이 곱은 $\rho_- < \rho < \rho_+$일 때 음수, $\rho = \rho_-$이거나 $\rho = \rho_+$일 때 $0$, 나머지에서 양수이다. 이 구간에는 양수가 들어 있으므로 튜링 불안정성이 있다.

(ii) $\sigma = 2\eta$이면 $0 < \sigma$이고 $\Delta = 0$이므로 $\det J = \sigma^2/(4d_1d_2) = d_1d_2\rho_*^2$이다. 따라서 $\det J_\rho = d_1d_2(\rho - \rho_*)^2$이다. 이것은 음수가 되지 않으므로 튜링 불안정성이 없다.

(iii) $\sigma < 2\eta$라 하자. $\rho = 0$이면 $\det J_0 = \det J > 0$이다. $0 < \rho$이면
$$
\begin{aligned}
\det J_\rho &> d_1d_2\rho^2 - 2\eta\rho + \det J \\
&= \bigl(\sqrt{d_1d_2}\,\rho - \sqrt{\det J}\bigr)^2 \ge 0
\end{aligned}
$$
이다. 따라서 튜링 불안정성이 없다.

**(3)** 튜링 불안정성이 있으면 (2)에 의해 $0 < \sigma$이다. $d_1$, $d_2$가 양수이므로 $a_{1,1}$과 $a_{2,2}$ 가운데 양수인 것이 있다. $a_{1,1} + a_{2,2} < 0$이므로 다른 하나는 음수이고 $a_{1,1}a_{2,2} < 0$이다. $0 < \det J$이므로 $a_{1,2}a_{2,1} < a_{1,1}a_{2,2} < 0$이다. $0 < a_{1,1}$이면 $a_{1,1} < -a_{2,2}$이고 $0 < \sigma$이므로
$$
a_{1,1}d_2 > -a_{2,2}d_1 > a_{1,1}d_1
$$
이고 $d_1 < d_2$이다. $0 < a_{2,2}$이면 첨자를 바꾸어 $d_2 < d_1$을 얻는다.

**(4)** (i) $a_{1,1} + a_{2,2} < 0$이므로 $a_{2,2} < 0$이고, (3)에서처럼 $a_{1,2}a_{2,1} < a_{1,1}a_{2,2} < 0$이다. $s = \sqrt{d_2/d_1}$, $\theta = \sqrt{\det J}$라 하자. $\sigma - 2\sqrt{d_1d_2\det J}$를 $d_1$로 나눈 값은
$$
\begin{aligned}
&a_{1,1}s^2 - 2\theta s + a_{2,2} \\
&\ = \frac{1}{a_{1,1}}\bigl((a_{1,1}s - \theta)^2 \\
&\qquad\quad - (\det J - a_{1,1}a_{2,2})\bigr)
\end{aligned}
$$
이다. $\det J - a_{1,1}a_{2,2} = -a_{1,2}a_{2,1}$이고, 이 수는 $\det J = \theta^2$보다 크므로 $\omega = \sqrt{-a_{1,2}a_{2,1}}$은 $\theta$보다 크다. 위의 값은
$$
\frac{1}{a_{1,1}}(a_{1,1}s - \theta - \omega)(a_{1,1}s - \theta + \omega)
$$
이고, $0 < s$이므로 둘째 인수는 양수이다. 따라서 이 값이 양수인 것은 정확히 $a_{1,1}s > \theta + \omega$일 때이고, $0$인 것은 정확히 두 쪽이 같을 때이다. 두 쪽이 양수이므로 $a_{1,1}$로 나누어 제곱하면 (2)에 의해 진술을 얻는다.

(ii) 두 좌표의 차례를 바꾸어도 대각합, 행렬식, $\sigma$는 그대로이고 (2)의 판정은 이것들과 $d_1d_2$만으로 쓰여 있으므로 (i)에서 나온다.

(iii) 이때 $\sigma \le 0$이므로 (2)의 부등식이 성립하지 않는다.
:::

## 예시와 반례

:::example[경계가 되는 확산계수의 비]
$$
J = \begin{pmatrix} 1 & -2 \\ 3 & -4 \end{pmatrix}
$$
이면 $\operatorname{tr} J = -3$, $\det J = 2$입니다. (4)의 경계값은
$$
(\sqrt{2} + \sqrt{6})^2 = 8 + 4\sqrt{3}
$$
이고, 이것은 $14.9$보다 크고 $15$보다 작습니다.

$d_1 = 1$, $d_2 = 30$이면 $\sigma = 26$, $\Delta = 676 - 240 = 436$이고 $\rho_\pm = (26 \pm \sqrt{436})/60$입니다. 어림하면 $0.085$와 $0.781$입니다. $\rho = 1/2$로 두면
$$
J_\rho = \begin{pmatrix} 1/2 & -2 \\ 3 & -19 \end{pmatrix}
$$
이고 행렬식은 $-9.5 + 6 = -3.5$로 음수입니다.
:::

:::counterexample[부호의 조건은 충분하지 않다]
같은 $J$에서 $d_1 = 1$, $d_2 = 10$이라 합시다. (3)의 조건 $a_{1,1}a_{2,2} < 0$, $a_{1,2}a_{2,1} < 0$, $d_1 < d_2$가 모두 성립합니다. 그러나 $\sigma = 10 - 4 = 6$이고 $2\sqrt{d_1d_2\det J} = 2\sqrt{20} > 8$이므로 튜링 불안정성이 없습니다.
:::

:::counterexample[등호이면 안정이 깨지지 않는다]
같은 $J$에서 $d_1 = 1$, $d_2 = 8 + 4\sqrt{3}$이면 (2)의 (ii)입니다. $\rho_*$에서 $J_\rho$는 $0$을 고윳값으로 갖지만 양수인 고윳값은 어느 $\rho$에서도 생기지 않습니다. $\rho_*$에서도 근의 실수부가 모두 음수인 것은 아니므로, 이 한 점은 안정인 쪽에도 넣지 않았습니다.
:::

:::counterexample[안정이 아닌 행렬에서 시작할 때]
$\operatorname{tr} J < 0 < \det J$라는 가정은 처음에 안정이었다는 뜻입니다. $J$가 대각성분이 $1$, $-3$인 대각행렬이면 $\rho = 1/2$, $D = \operatorname{diag}(1, 1)$에서 $J_\rho$는 양수인 고윳값 $1/2$을 갖습니다. 이것은 $J$에 처음부터 있던 불안정이 줄어든 것이지 확산이 만든 것이 아닙니다.
:::

## 확인 질문

:::check[$d_1 = d_2 = d$이면 왜 튜링 불안정성이 없는가?]
$J_\rho = J - \rho dI_2$이므로 $J_\rho$의 근은 정확히 $J$의 근에서 $\rho d$를 뺀 것입니다. 실수부가 음수인 수에서 $0$ 이상인 수를 빼면 여전히 실수부가 음수입니다.
:::

:::check[$D$를 $2D$로 바꾸면 무엇이 달라지는가?]
판정은 달라지지 않습니다. $\sigma$와 $2\sqrt{d_1d_2\det J}$가 모두 두 배가 됩니다. 다만 $\rho_-$와 $\rho_+$는 절반이 됩니다. $J - \rho(2D) = J - (2\rho)D$이기 때문입니다.
:::
