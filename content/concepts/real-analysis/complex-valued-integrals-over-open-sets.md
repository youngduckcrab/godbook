---
title: 복소수값 함수의 열린집합 위의 적분
title_en: Integrals of Complex-Valued Functions over Open Sets
aliases: [복소수값 함수의 중적분, ℝⁿ 위의 복소수값 함수의 적분, integral of a complex-valued function of several variables]
kind: definition
field: real-analysis
msc: ["26B15", "42B10"]
level: grad
summary: "열린집합 위의 복소수값 함수의 적분을 실수부와 허수부의 적분으로 정한다. 절댓값의 부등식, 변수 바꾸기, 반복적분, 극한, 매개변수 적분의 미분, 경계의 항이 없는 부분적분이 실함수일 때와 같은 꼴로 성립한다."
requires: [complex-number, complex-field, complex-conjugate, modulus-of-complex-number, continuity-of-complex-operations, improper-integral-of-complex-valued-function, partial-derivative, partial-differential-equation, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, decreasing-limits-of-integrals, symmetry-of-mixed-partial-derivatives, classical-and-weak-solutions, parameter-integrals-over-open-sets]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.1.3소절 Complex-valued functions, 첫 세 문단 (p.142)"
    checked: original
    note: "출처(p.142)는 f = u + iv 의 적분을 ∫u + i∫v 로 정하고 'We make the same definition for every other type of integral (improper, multivariable, etc.)'라고 적는다. 이 항목의 정의는 그 여러 변수의 경우를 열린집합 위의 적분에 쓴 것이다. 도함수를 실수부와 허수부로 정하는 것은 셋째 문단에 한 변수의 경우로 있다. (1)–(6)은 이 사이트의 실함수에 관한 항목들을 실수부와 허수부에 쓴 것이고 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
복소수와 $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소수값 함수의 $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$, $\overline{f}$, $f + g$, $fg$, $cf$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. 상자마다 적분가능, 절대적분가능, $\int_U$, 집합족 $\mathcal{K}(U)$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, 번호 열 $\alpha$와 $\partial_\alpha$는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 것이다. $n$은 자연수이고 $U$는 $\mathbb{R}^n$의 열린집합이다(공집합이어도 된다).

**적분.** 함수 $f : U \to \mathbb{C}$가 $U$에서 **상자마다 적분가능**한 것은 정확히 $\operatorname{Re} f$와 $\operatorname{Im} f$가 모두 상자마다 적분가능할 때이고, **절대적분가능**한 것은 정확히 둘이 모두 절대적분가능할 때이다. $f$가 절대적분가능하면
$$
\int_U f = \int_U \operatorname{Re} f + i\int_U \operatorname{Im} f
$$
로 둔다. $\int_U f(x)\,dx$로도 쓴다.

**편도함수.** $f : U \to \mathbb{C}$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하다, 매끄럽다는 것은 정확히 $\operatorname{Re} f$와 $\operatorname{Im} f$가 모두 그럴 때이고, $\partial_\alpha f = \partial_\alpha \operatorname{Re} f + i\,\partial_\alpha \operatorname{Im} f$로 둔다(오른쪽의 두 함수가 있을 때). 한 번 연속미분가능한 것을 연속미분가능하다고 한다.

다음이 성립한다. $f, g, h : U \to \mathbb{C}$이고 $c$는 복소수이다.

1. (절댓값) $f$가 상자마다 적분가능하면 $|f|$도 그렇고, $f$가 절대적분가능한 것은 정확히 $\int_U |f| < \infty$일 때이다. 절대적분가능한 $f$, $g$에 대하여 $f + g$, $cf$, $\overline{f}$는 절대적분가능하고
   $$
   \begin{gathered}
   \int_U (f + g) = \int_U f + \int_U g, \\
   \int_U cf = c\int_U f, \quad \int_U \overline{f} = \overline{\int_U f}, \\
   \Bigl|\int_U f\Bigr| \le \int_U |f|
   \end{gathered}
   $$
   이다.
2. (곱과 비교) $f$와 $g$가 상자마다 적분가능하면 $fg$도 그렇다. 연속함수는 상자마다 적분가능하다. $h$가 상자마다 적분가능하고, $|h| \le v$이고 $\int_U v < \infty$인 상자마다 적분가능한 $v : U \to \mathbb{R}$가 있으면 $h$는 절대적분가능하다. 특히 $f$가 절대적분가능하고 $h$가 상자마다 적분가능하며 실수 $C$가 $|h| \le C$를 만족하면 $hf$는 절대적분가능하고 $\bigl|\int_U hf\bigr| \le C\int_U |f|$이다. 상자마다 적분가능하고 $U$에 포함되는 어떤 콤팩트 집합 밖에서 $0$인 함수는 절대적분가능하다.
3. (실함수에서 옮긴 것)
   - (i) (변수 바꾸기) $\gamma : V \to \mathbb{R}^n$이 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 $g$의 조건을 만족하고 $U = \gamma(V)$라 하자. $f : U \to \mathbb{C}$가 상자마다 적분가능한 것은 정확히 $f \circ \gamma$가 $V$에서 그럴 때이다. 그때 $f$가 절대적분가능한 것은 정확히 $(f \circ \gamma)J_\gamma$가 그럴 때이고, 이때 $\int_U f = \int_V f(\gamma(x))J_\gamma(x)\,dx$이다.
   - (ii) (반복적분) $V \subseteq \mathbb{R}^k$와 $W \subseteq \mathbb{R}^l$이 열린집합이고, $f : V \frown W \to \mathbb{C}$가 상자마다 적분가능하며, 한 묶음의 변수를 고정한 단면 $f(x \frown \cdot) : W \to \mathbb{C}$와 $f(\cdot \frown y) : V \to \mathbb{C}$가 모두 상자마다 적분가능하다고 하자. 또 $|f| \le p$이고, $p$와 두 묶음의 순서를 바꾼 함수 $p^\sigma(y \frown x) = p(x \frown y)$가 모두 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 단면 조건을 만족하며 $\int_{V \frown W} p < \infty$인 $p : V \frown W \to \mathbb{R}$가 있다고 하자. 그러면 $f$와 모든 단면은 절대적분가능하고, 단면의 적분은 남은 변수에 대하여 절대적분가능하며
     $$
     \begin{aligned}
     &\int_{V \frown W} f \\
     &= \int_V \int_W f(x \frown y)\,dy\,dx \\
     &= \int_W \int_V f(x \frown y)\,dx\,dy
     \end{aligned}
     $$
     이다. $u : V \to \mathbb{R}$와 $w : W \to \mathbb{R}$가 $0$ 이상이고 절대적분가능하면 $p(x \frown y) = u(x)w(y)$는 $p$에 관한 조건을 모두 만족한다.
   - (iii) (극한) $h_m : U \to \mathbb{C}$와 $h$가 상자마다 적분가능하고, $0 \le v$이고 $\int_U v < \infty$인 상자마다 적분가능한 $v$가 있어 모든 자연수 $m$에서 $|h_m| \le v$이며, $\mathcal{K}(U)$의 원소마다 그 위에서 $h_m$이 $h$로 고르게 수렴한다고 하자. 그러면 $h_m$과 $h$는 절대적분가능하고 $\int_U |h_m - h|$는 $0$으로, $\int_U h_m$은 $\int_U h$로 수렴한다.
   - (iv) (매개변수) [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)–(4)는 $k : X \times U \to \mathbb{C}$가 연속이고 $w : U \to \mathbb{C}$가 상자마다 적분가능할 때에도 같은 말로 성립한다. 여기서 국소적으로 지배된다는 조건의 절댓값은 복소수의 절댓값이고, (3)의 $L$은 실수값 계수를 갖는 것이다.
4. ($n = 1$) $J$가 $\mathbb{R}$의 유계이거나 유계가 아닌 열린구간이고 $f : J \to \mathbb{C}$라 하자. $f$가 절대적분가능한 것은 정확히 $f$가 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 뜻으로 국소 적분가능하고 그 이상적분이 절대수렴할 때이고, 그때 $\int_J f$는 이상적분의 값과 같다.
5. (경계의 항이 없는 부분적분) $j \in \{1, \dots, n\}$이라 하자. $\varphi : U \to \mathbb{C}$가 연속미분가능하고 $U$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면 $\int_U \partial_j\varphi = 0$이다. $f$, $g$가 연속미분가능하고 둘 가운데 하나가 $U$에 포함되는 어떤 콤팩트 집합 밖에서 $0$이면
   $$
   \int_U (\partial_jf)g = -\int_U f\,\partial_jg
   $$
   이다.
6. (편도함수의 규칙) $k$가 $0$ 이상인 정수이고 $f$, $g$가 $k$번 연속미분가능하면 $f + g$, $cf$, $fg$, $\overline{f}$도 그렇다. $k \ge 1$이면 $\partial_j(f + g) = \partial_jf + \partial_jg$, $\partial_j(cf) = c\,\partial_jf$, $\partial_j\overline{f} = \overline{\partial_jf}$, $\partial_j(fg) = (\partial_jf)g + f\,\partial_jg$이다. 길이가 $k$ 이하인 번호 열의 순서를 바꾸어도 $\partial_\alpha f$는 같다.
:::

:::english
Complex numbers with $\operatorname{Re}$, $\operatorname{Im}$, $i$, the operations of the field $\mathbb{C}$ and the convention of writing a real number where a complex number is expected, the conjugate and the absolute value are those of their entries. For complex-valued functions, $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$, $\overline{f}$, $f + g$, $fg$, $cf$ are those of the entry on continuity of complex operations. Integrable on every box, absolutely integrable, $\int_U$ and the family $\mathcal{K}(U)$ are those of the entry on the integral on an open set, and index sequences $\alpha$ and $\partial_\alpha$ are those of the entry on partial differential equations. Here $n$ is a natural number and $U$ is an open set of $\mathbb{R}^n$, possibly empty.

**Integral.** A function $f : U \to \mathbb{C}$ is **integrable on every box** in $U$ exactly when $\operatorname{Re} f$ and $\operatorname{Im} f$ are both integrable on every box, and **absolutely integrable** exactly when both are absolutely integrable. For absolutely integrable $f$ we put
$$
\int_U f = \int_U \operatorname{Re} f + i\int_U \operatorname{Im} f,
$$
also written $\int_U f(x)\,dx$.

**Partial derivatives.** $f : U \to \mathbb{C}$ is $k$ times continuously differentiable, or smooth, exactly when $\operatorname{Re} f$ and $\operatorname{Im} f$ both are, and $\partial_\alpha f = \partial_\alpha \operatorname{Re} f + i\,\partial_\alpha \operatorname{Im} f$ (when both functions on the right exist). Continuously differentiable means once continuously differentiable.

The following hold for $f, g, h : U \to \mathbb{C}$ and a complex number $c$.

1. (Absolute value) If $f$ is integrable on every box, so is $|f|$, and $f$ is absolutely integrable exactly when $\int_U |f| < \infty$. For absolutely integrable $f$, $g$ the functions $f + g$, $cf$, $\overline{f}$ are absolutely integrable and
   $$
   \begin{gathered}
   \int_U (f + g) = \int_U f + \int_U g, \\
   \int_U cf = c\int_U f, \quad \int_U \overline{f} = \overline{\int_U f}, \\
   \Bigl|\int_U f\Bigr| \le \int_U |f|.
   \end{gathered}
   $$
2. (Products and comparison) If $f$ and $g$ are integrable on every box, so is $fg$. Continuous functions are integrable on every box. If $h$ is integrable on every box and there is $v : U \to \mathbb{R}$, integrable on every box, with $|h| \le v$ and $\int_U v < \infty$, then $h$ is absolutely integrable. In particular, if $f$ is absolutely integrable, $h$ is integrable on every box and a real $C$ satisfies $|h| \le C$, then $hf$ is absolutely integrable and $\bigl|\int_U hf\bigr| \le C\int_U |f|$. A function that is integrable on every box and $0$ outside some compact set contained in $U$ is absolutely integrable.
3. (Carried over from real functions)
   - (i) (Change of variables) Let $\gamma : V \to \mathbb{R}^n$ satisfy the conditions on $g$ in the entry on change of variables on open sets and let $U = \gamma(V)$. $f : U \to \mathbb{C}$ is integrable on every box exactly when $f \circ \gamma$ is so on $V$. In that case $f$ is absolutely integrable exactly when $(f \circ \gamma)J_\gamma$ is, and then $\int_U f = \int_V f(\gamma(x))J_\gamma(x)\,dx$.
   - (ii) (Iterated integrals) Let $V \subseteq \mathbb{R}^k$ and $W \subseteq \mathbb{R}^l$ be open, let $f : V \frown W \to \mathbb{C}$ be integrable on every box, and suppose that all sections $f(x \frown \cdot) : W \to \mathbb{C}$ and $f(\cdot \frown y) : V \to \mathbb{C}$, with one group of variables fixed, are integrable on every box. Suppose also that there is $p : V \frown W \to \mathbb{R}$ with $|f| \le p$ and $\int_{V \frown W} p < \infty$ such that $p$ and the function with the two groups exchanged, $p^\sigma(y \frown x) = p(x \frown y)$, both satisfy the section condition of the entry on iterated integrals on open sets. Then $f$ and all sections are absolutely integrable, the integrals of the sections are absolutely integrable in the remaining variable, and
     $$
     \begin{aligned}
     &\int_{V \frown W} f \\
     &= \int_V \int_W f(x \frown y)\,dy\,dx \\
     &= \int_W \int_V f(x \frown y)\,dx\,dy.
     \end{aligned}
     $$
     If $u : V \to \mathbb{R}$ and $w : W \to \mathbb{R}$ are nonnegative and absolutely integrable, then $p(x \frown y) = u(x)w(y)$ satisfies all the conditions on $p$.
   - (iii) (Limits) Let $h_m : U \to \mathbb{C}$ and $h$ be integrable on every box, let $v$ be integrable on every box with $0 \le v$, $\int_U v < \infty$ and $|h_m| \le v$ for every natural number $m$, and let $h_m$ converge to $h$ uniformly on each member of $\mathcal{K}(U)$. Then $h_m$ and $h$ are absolutely integrable, $\int_U |h_m - h|$ converges to $0$ and $\int_U h_m$ converges to $\int_U h$.
   - (iv) (Parameters) Parts (1)–(4) of the entry on parameter integrals over open sets hold in the same words when $k : X \times U \to \mathbb{C}$ is continuous and $w : U \to \mathbb{C}$ is integrable on every box. The absolute value in the condition of local domination is that of complex numbers, and the $L$ in its part (3) has real-valued coefficients.
4. ($n = 1$) Let $J$ be a bounded or unbounded open interval of $\mathbb{R}$ and $f : J \to \mathbb{C}$. Then $f$ is absolutely integrable exactly when it is locally integrable in the sense of the entry on improper integrals of complex-valued functions and its improper integral converges absolutely, and then $\int_J f$ equals the improper integral.
5. (Integration by parts without boundary terms) Let $j \in \{1, \dots, n\}$. If $\varphi : U \to \mathbb{C}$ is continuously differentiable and $0$ outside some compact set contained in $U$, then $\int_U \partial_j\varphi = 0$. If $f$, $g$ are continuously differentiable and one of them is $0$ outside some compact set contained in $U$, then
   $$
   \int_U (\partial_jf)g = -\int_U f\,\partial_jg.
   $$
6. (Rules for partial derivatives) If $k$ is a nonnegative integer and $f$, $g$ are $k$ times continuously differentiable, so are $f + g$, $cf$, $fg$, $\overline{f}$. If $k \ge 1$, then $\partial_j(f + g) = \partial_jf + \partial_jg$, $\partial_j(cf) = c\,\partial_jf$, $\partial_j\overline{f} = \overline{\partial_jf}$ and $\partial_j(fg) = (\partial_jf)g + f\,\partial_jg$. Reordering an index sequence of length at most $k$ does not change $\partial_\alpha f$.
:::

## 직관

복소수값 함수의 적분은 새로운 적분이 아닙니다. 평면의 벡터를 좌표마다 더하듯 실수부와 허수부를 따로 적분해 묶은 것입니다. 그래서 선형성, 변수 바꾸기, 반복적분처럼 등식으로 된 사실은 두 성분에 한 번씩 쓰면 끝납니다.

성분마다 쓰는 것으로 끝나지 않는 사실은 $|\int_U f| \le \int_U |f|$ 하나입니다. 성분마다 어림해 더하면 오른쪽에 불필요한 상수가 붙습니다. 대신 적분값 $\int_U f$가 양의 실수축을 향하도록 평면을 미리 돌려 둡니다. 돌린 뒤에는 실수부만 보면 되고, 실수부는 절댓값을 넘지 않습니다.

푸리에 변환을 다룰 때 쓰는 것이 (3)입니다. 절댓값이 $1$인 함수 $\exp(-2\pi i\langle x, \xi\rangle)$를 곱해도 $|f|$는 그대로이므로, 누르는 함수를 찾는 일은 모두 실함수의 문제로 남습니다.

## 증명

:::idea
모든 것을 실수부와 허수부의 실함수에 대한 사실로 옮긴다. $|\operatorname{Re} f|, |\operatorname{Im} f| \le |f| \le |\operatorname{Re} f| + |\operatorname{Im} f|$가 두 쪽의 가정을 이어 준다. (1)의 부등식만은 적분값을 양수로 돌리는 절댓값 $1$인 수를 곱해 얻는다.
:::

:::hint
$\int_U f \ne 0$일 때 $c\int_U f$가 양의 실수가 되게 하는 $|c| = 1$인 복소수 $c$를 적어 보아라. 그러면 $\int_U cf$의 허수부는 얼마인가?
:::

:::proof
$a = \operatorname{Re} f$, $b = \operatorname{Im} f$로 쓰면 [[modulus-of-complex-number]]의 (6)에 의해 $|a|, |b| \le |f| \le |a| + |b|$이다.

**(1).** $|f| = \sqrt{a^2 + b^2}$이다. [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)에 의해 $a^2 + b^2$은 상자마다 적분가능하고, (2)의 (i)에 의해 $U$에 포함되는 닫힌 상자에서 유계이므로 그 제곱근도 거기에서 유계이다. $[0, \infty)$ 위의 제곱근은 연속이므로 같은 항목의 (2)의 (v)에 의해 $|f|$는 상자마다 적분가능하다. 위의 두 부등식과 그 항목의 (4)의 (i)에 의해 $\int_U |f| < \infty$인 것은 정확히 $\int_U |a|$와 $\int_U |b|$가 모두 $\infty$보다 작을 때이다.

$f + g$, $cf$, $\overline{f}$의 실수부와 허수부는 $f$, $g$의 실수부와 허수부의 실수 계수 일차결합이다. 따라서 절대적분가능성과 세 등식은 같은 항목의 (4)의 (ii)에서 나온다. 예를 들어 $c = s + ti$이면 $\operatorname{Re}(cf) = sa - tb$, $\operatorname{Im}(cf) = ta + sb$이므로 $\int_U cf = (s + ti)\bigl(\int_U a + i\int_U b\bigr)$이다.

부등식을 보이자. $I = \int_U f$가 $0$이면 분명하다. $I \ne 0$이면 $c = \overline{I}/|I|$로 둔다. $|c| = 1$이고 $cI = |I|$이므로 $\int_U cf = |I|$는 실수이고, 따라서
$$
\begin{aligned}
|I| &= \int_U \operatorname{Re}(cf) \\
&\le \int_U |cf| = \int_U |f|
\end{aligned}
$$
이다.

**(2).** $fg$의 실수부와 허수부는 $f$, $g$의 성분들의 곱의 합과 차이므로 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)). 연속인 $f$의 성분은 연속이므로([[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)) 같은 항목의 (2)의 (ii)에 의해 상자마다 적분가능하다. $|h| \le v$이고 $\int_U v < \infty$이면 그 항목의 (4)의 (i)에 의해 $\int_U |h| < \infty$이므로 (1)에 의해 $h$는 절대적분가능하다. $|hf| \le C|f|$이므로 다음 주장은 (1)에서 나온다. 끝으로 $h$가 콤팩트 집합 $K \subseteq U$ 밖에서 $0$이라 하자. 그 항목의 (1)에 의해 $K \subseteq E_m(U)$인 $m$이 있고, $|h| = \chi_{E_m(U)}|h|$이므로 (5)의 (ii)에 의해 $\int_U |h| < \infty$이다.

**(3).** (i) [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (1)과 (3)을 $\operatorname{Re} f$와 $\operatorname{Im} f$에 쓴다.

(ii) $p$가 단면 조건을 만족하고 $|\operatorname{Re} f| \le p$이며 $\operatorname{Re} f$와 그 단면이 상자마다 적분가능하므로, [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)의 (iii)에 의해 $\operatorname{Re} f$는 단면 조건을 만족한다. 두 묶음의 순서를 바꾼 $(\operatorname{Re} f)^\sigma$도 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (i)에 의해 상자마다 적분가능하므로 $p^\sigma$로 같은 결론을 얻는다. $\int p < \infty$이므로 $\operatorname{Re} f$는 절대적분가능하다. 이제 앞 항목의 (2)의 (ii)가 첫 등식과 단면의 적분의 절대적분가능성을 주고, 뒤 항목의 (6)의 (ii)가 둘째 등식을 준다. $\operatorname{Im} f$도 같다.

마지막 문장을 보이자. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)에 의해 $p(x \frown y) = u(x)w(y)$는 상자마다 적분가능하고 $\int p = \int_V u \cdot \int_W w < \infty$이다. $x$에서의 단면은 $u(x)w$이므로 절대적분가능하고 그 적분 $u(x)\int_W w$는 $x$에 대하여 상자마다 적분가능하다. $p^\sigma$도 $u$와 $w$의 자리만 바뀐 같은 꼴이다.

(iii) $|\operatorname{Re} h_m - \operatorname{Re} h| \le |h_m - h|$이고 $|\operatorname{Re} h_m| \le v$이므로 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (4)를 $\operatorname{Re} h_m$에 쓸 수 있고, $\operatorname{Im} h_m$에도 쓸 수 있다. $|h_m - h| \le |\operatorname{Re}(h_m - h)| + |\operatorname{Im}(h_m - h)|$이므로 $\int_U |h_m - h|$는 $0$으로 수렴하고, 마지막 결론은 (1)의 부등식에서 나온다.

(iv) $k = k_1 + ik_2$, $w = w_1 + iw_2$로 실수부와 허수부를 나누면
$$
\begin{aligned}
kw &= (k_1w_1 - k_2w_2) \\
&\quad + i(k_1w_2 + k_2w_1)
\end{aligned}
$$
이다. $r, s \in \{1, 2\}$마다 $|k_rw_s| \le |k|\,|w|$이므로, $kw$를 누르는 함수는 네 곱 $k_rw_s$를 모두 누른다. 편도함수 $\partial_jk$에 대해서도 같다. 그러므로 그 항목의 (1)–(4)를 네 곱에 쓰고 더하면 된다. (3)의 $L$의 계수가 실수값이면 $Lk = Lk_1 + iLk_2$이므로 $Lk = 0$은 $Lk_1 = 0$이고 $Lk_2 = 0$이라는 것과 같다.

**(4).** $\operatorname{Re} f$와 $\operatorname{Im} f$에 [[integral-on-an-open-set|열린집합 위의 적분]]의 (9)를 쓴다. 이상적분이 절대수렴한다는 것은 $|f|$의 이상적분이 수렴한다는 것이고, 그 항목의 (9)의 (ii)에 의해 $\int_J |f| < \infty$라는 것과 같다. 국소 적분가능은 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (1)의 (i)에 의해 성분마다의 조건이다.

**(6).** (5)에 쓰므로 먼저 보인다. 더하기, 상수배, 곱의 성분은 $f$, $g$의 성분들의 곱과 실수 계수 일차결합이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $k$번 연속미분가능하다. $\partial_j$의 식은 실함수의 편미분 규칙([[partial-derivative|편도함수와 방향 미분계수]]의 (5))을 성분에 쓴 것이다. 번호 열 $\alpha$에서 이웃한 두 번호 $m$, $\ell$을 맞바꾸자. $\partial_\alpha f = \partial_\beta\partial_m\partial_\ell\partial_\delta f$로 쓰면 $\partial_\delta f$의 성분은 두 번 연속미분가능하므로 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_m$과 $\partial_\ell$을 바꿀 수 있다. 이웃한 번호를 맞바꾸는 일을 되풀이하면 모든 순서를 얻는다.

**(5).** 먼저 $\varphi$가 실수값이라 하자. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에서 $G$를 값이 $e_j$인 상수 사상으로 두면 $\operatorname{div} G = 0$이고 $\langle \operatorname{grad} \varphi, G \rangle = \partial_j\varphi$이므로 $\int_U \partial_j\varphi = 0$이다. 복소수값이면 성분마다 쓴다.

$f$가 콤팩트 집합 $K \subseteq U$ 밖에서 $0$이라 하자. $U - K$는 열린집합이고 거기에서 $f = 0$이므로 $\partial_jf$도 $K$ 밖에서 $0$이다. 따라서 $(\partial_jf)g$와 $f\,\partial_jg$는 연속이고 $K$ 밖에서 $0$이어서 (2)에 의해 절대적분가능하다. $\varphi = fg$는 연속미분가능하고 $K$ 밖에서 $0$이므로 (6)과 앞 문단에 의해 $0 = \int_U \partial_j(fg) = \int_U (\partial_jf)g + \int_U f\,\partial_jg$이다. $g$가 콤팩트 집합 밖에서 $0$일 때도 같다.
:::

## 예시와 반례

:::example[정사각형 위에서 한 바퀴씩 도는 함수]
$U = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ 0 < x_2 < 1\}$이고 $f(x) = \exp(2\pi i(x_1 + x_2))$라 합시다. $|f| = 1$이므로 $\int_U |f| = 1$입니다. $f$는 곱꼴이므로 (3)의 (ii)에 의해
$$
\int_U f = \Bigl(\int_0^1 \exp(2\pi is)\,ds\Bigr)^2 = 0
$$
입니다. 값들이 원을 고르게 한 바퀴 돌며 지워져서 (1)의 부등식의 왼쪽이 $0$이 됩니다.
:::

:::example[한 방향만 가리키는 함수에서는 등호]
$v : U \to \mathbb{R}$가 $0$ 이상이고 절대적분가능하며 $c$가 복소수라 하고 $f = cv$로 둡시다. $\bigl|\int_U f\bigr| = |c|\int_U v = \int_U |f|$입니다. 성분마다 어림해 더하면 $c = 1 + i$일 때 오른쪽이 $2\int_U v$가 되어 참값 $\sqrt{2}\int_U v$보다 큽니다. (1)의 부등식에는 이런 손실이 없습니다.
:::

:::counterexample[절댓값은 적분가능한데 함수는 적분가능하지 않은 경우]
$U = (0, 1)$이고 $f$의 값이 유리수에서 $1$, 무리수에서 $i$라 합시다. $|f|$는 값이 $1$인 상수함수이므로 상자마다 적분가능합니다. 그러나 $\operatorname{Re} f$는 유리수에서 $1$, 무리수에서 $0$이므로 어떤 비퇴화 닫힌구간에서도 리만 적분가능하지 않습니다. 그래서 (1)에서 $\int_U |f| < \infty$로 판정할 때에는 $f$가 상자마다 적분가능하다는 가정이 먼저 있어야 합니다.
:::

:::counterexample[콤팩트 집합 밖에서 0 이 아니면 경계의 항이 남는다]
$U = (0, 1)$이고 $\varphi(s) = s$라 합시다. $\varphi$는 매끄럽고 유계이지만 $U$에 포함되는 어떤 콤팩트 집합 밖에서도 영함수가 아닙니다. $\int_U \varphi' = 1$이어서 (5)의 첫 식이 성립하지 않습니다.
:::

## 확인 질문

:::check[U 가 공집합이면 (1)–(5)는 무엇을 말하는가?]
모든 적분이 $0$이고 모든 함수가 절대적분가능하므로 등식과 부등식이 모두 $0 = 0$, $0 \le 0$이 됩니다.
:::

:::check[f 가 절대적분가능하고 a 가 실수벡터이면 exp(2πi⟨a, x⟩)f(x) 의 적분은 있는가?]
있습니다. $\exp(2\pi i\langle a, x\rangle)$는 연속이고 절댓값이 $1$이므로 (2)에서 $C = 1$로 둘 수 있습니다. 곱의 절댓값은 $|f|$ 그대로입니다.
:::
