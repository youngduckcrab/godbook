---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Primitive Recursive Notations 절의 연습문제(곱셈의 원시 재귀 표기를 모두 적기), content/computability/recursive-functions/notation-pr-functions.tex:47–49 — 문제 '네 수를 표기로 읽기'와 같은 발상(원시 재귀 표기와 그것이 나타내는 함수를 맞대어 본다. 출처는 함수에서 표기를 만들고, 이 문제는 수에서 함수를 읽는다)"
added: 2026-12-17
---

:::exercise[네 수를 표기로 읽기]
$z = \operatorname{code}(0, 0)$으로 두고 다음 네 수를 생각한다. 이 네 수가 $1$자리 표기임을 보이고, 각각이 나타내는 부분함수를 구하라. 또 $e_i$마다 $\llbracket e_i \rrbracket_1$을 구하라.
$$
\begin{aligned}
e_1 &= \operatorname{code}(4, 1, z, \operatorname{code}(2, 2, 2)), \\
e_2 &= \operatorname{code}(4, 1, z, \operatorname{code}(2, 2, 1)), \\
e_3 &= \operatorname{code}(5, 1, \operatorname{code}(2, 2, 1)), \\
e_4 &= \operatorname{code}(4, 1, z, g), \\
g &= \operatorname{code}(5, 2, \operatorname{code}(2, 3, 1))
\end{aligned}
$$
:::

:::solution
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 정의에서 $z$는 $0$자리, $\operatorname{code}(2, k, i)$($1 \le i \le k$)는 $k$자리 표기이다. 재귀 표기 규칙을 $k = 0$으로 쓰면, $0$자리 표기 $z$와 $2$자리 표기 $p$에서 $\operatorname{code}(4, 1, z, p)$는 $1$자리 표기이고, 같은 항목의 (3)에 의해 그것이 나타내는 부분함수는 $\operatorname{Rec}(\operatorname{Zero}, \operatorname{den}(p))$이다. 최소화 표기 규칙은 $(k+1)$자리 표기 $p$에서 $k$자리 표기 $\operatorname{code}(5, k, p)$를 주고, 그것은 $\operatorname{Mn}(\operatorname{den}(p))$를 나타낸다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $1$자리 표기 $e$마다 $\llbracket e \rrbracket_1 = \operatorname{den}(e)$이다.

**$e_1$.** $\operatorname{code}(2, 2, 2)$는 $\operatorname{Proj}^2_2$의 $2$자리 표기이므로 $e_1$은 $1$자리 표기이고 $h = \operatorname{den}(e_1) = \operatorname{Rec}(\operatorname{Zero}, \operatorname{Proj}^2_2)$이다. $h(0) = 0$이고 $h(y + 1) = \operatorname{Proj}^2_2(y, h(y)) = h(y)$이므로 [[mathematical-induction|수학적 귀납법]]으로 모든 $y$에서 $h(y) = 0$이다. 곧 $\llbracket e_1 \rrbracket_1 = \operatorname{Const}^1_0$이다.

**$e_2$.** 같은 방법으로 $e_2$는 $1$자리 표기이고 $\operatorname{den}(e_2) = \operatorname{Rec}(\operatorname{Zero}, \operatorname{Proj}^2_1)$이다. [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (4)에 의해 이것은 $\operatorname{pred}$이다. $\llbracket e_2 \rrbracket_1 = \operatorname{pred}$이다.

**$e_3$.** $\operatorname{code}(2, 2, 1)$은 $2 = 1 + 1$자리 표기이므로 최소화 표기 규칙($k = 1$)에 의해 $e_3$은 $1$자리 표기이고 $\operatorname{den}(e_3) = \operatorname{Mn}(\operatorname{Proj}^2_1)$이다. $\operatorname{Proj}^2_1$은 전역이고 $\operatorname{Proj}^2_1(x, y) = x$이므로, [[unbounded-minimization|최소화]]의 (2)에 의해 $\operatorname{Mn}(\operatorname{Proj}^2_1)$은 $x = 0$에서만 정의되고 그 값은 $0$이다. 곧 $\llbracket e_3 \rrbracket_1 = \{(\langle 0 \rangle, 0)\}$이다.

**$e_4$.** $\operatorname{code}(2, 3, 1)$은 $\operatorname{Proj}^3_1$의 $3$자리 표기이므로 최소화 표기 규칙($k = 2$)에 의해 $g$는 $2$자리 표기이고 $G = \operatorname{den}(g) = \operatorname{Mn}(\operatorname{Proj}^3_1)$이다. $e_3$과 같은 이유로 $G$는 $\langle y, t \rangle$에서 정의되는 것이 정확히 $y = 0$일 때이고 그 값은 $0$이다. $e_4$는 $1$자리 표기이고 $H = \operatorname{den}(e_4) = \operatorname{Rec}(\operatorname{Zero}, G)$이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 원시 재귀의 (i), (ii)로 차례로 보면
- $H(0) = \operatorname{Zero}(\varepsilon) = 0$이다.
- $G$가 $\langle 0, H(0) \rangle = \langle 0, 0 \rangle$에서 정의되므로 $H(1) = G(0, 0) = 0$이다.
- $G$가 $\langle 1, H(1) \rangle = \langle 1, 0 \rangle$에서 정의되지 않으므로 $H$는 $\langle 2 \rangle$에서 정의되지 않는다.

같은 항목의 (3)의 (i)에 의해 $H$는 $y \ge 2$인 어떤 $\langle y \rangle$에서도 정의되지 않는다. 곧 $\llbracket e_4 \rrbracket_1 = \{(\langle 0 \rangle, 0), (\langle 1 \rangle, 0)\}$이다.
:::

:::exercise[앞 수 함수의 계산 기록]
$z = \operatorname{code}(0, 0)$, $p = \operatorname{code}(2, 2, 1)$, $e_2 = \operatorname{code}(4, 1, z, p)$라 하자(앞 문제의 $e_2$). 다음 여섯 셋쌍이 이 순서로 [[evaluation-relation|계산 관계]]의 $(R_{\mathrm{E}}, B_{\mathrm{E}})$-형성열임을 보여라.
$$
\begin{aligned}
t_1 &= \langle z, 0, 0 \rangle, \\
t_2 &= \langle e_2, \operatorname{code}(0), 0 \rangle, \\
t_3 &= \langle p, \operatorname{code}(0, 0), 0 \rangle, \\
t_4 &= \langle e_2, \operatorname{code}(1), 0 \rangle, \\
t_5 &= \langle p, \operatorname{code}(1, 0), 1 \rangle, \\
t_6 &= \langle e_2, \operatorname{code}(2), 1 \rangle
\end{aligned}
$$
$s = \operatorname{code}(\langle \operatorname{code}(t_1), \dots, \operatorname{code}(t_6) \rangle)$로 둘 때 $\mathrm{T}_1(e_2, 2, s)$와 $\mathrm{U}(s) = 1$을 보이고, 이것이 $\operatorname{pred}(2) = 1$과 맞는지 확인하라. 순서를 바꾼 $t_1, t_3, t_2, t_5, t_4, t_6$의 부호 $s'$도 기록인가?
:::

:::solution
$e_2 = \operatorname{code}(4, 0 + 1, z, p)$이고 $z$는 $0$자리, $p$는 $2$자리 표기이므로, [[evaluation-relation|계산 관계]]의 재귀 계산 규칙을 $k = 0$, $\vec{x} = \varepsilon$으로 쓴다. 그러면 $\operatorname{code}(\vec{x}, a) = \operatorname{code}(a)$, $\operatorname{code}(\vec{x}, a, v) = \operatorname{code}(a, v)$이고, 두 규칙은
$$
\begin{aligned}
&(\langle \langle z, 0, y \rangle \rangle, \langle e_2, \operatorname{code}(0), y \rangle), \\
&(\langle \langle e_2, \operatorname{code}(a), v \rangle, \langle p, \operatorname{code}(a, v), y \rangle \rangle, \\
&\quad \langle e_2, \operatorname{code}(a + 1), y \rangle)
\end{aligned}
$$
이다(첫째 규칙의 $\operatorname{code}(\vec{x}) = \operatorname{code}(\varepsilon) = 0$). 여섯 셋쌍을 차례로 본다.

1. $t_1 = \langle \operatorname{code}(0, 0), 0, 0 \rangle$은 $B_{\mathrm{E}}$의 첫째 원소이다.
2. $t_2$는 첫째 규칙($y = 0$)의 결론이고 전제 $t_1$이 앞에 있다.
3. $t_3$은 $B_{\mathrm{E}}$의 셋째 꼴($k = 2$, $i = 1$, $\vec{x} = \langle 0, 0 \rangle$, $x_1 = 0$)이다.
4. $t_4$는 둘째 규칙($a = 0$, $v = 0$, $y = 0$)의 결론이고 전제 $t_2$, $t_3$이 앞에 있다.
5. $t_5$는 $B_{\mathrm{E}}$의 셋째 꼴($\vec{x} = \langle 1, 0 \rangle$, $x_1 = 1$)이다.
6. $t_6$은 둘째 규칙($a = 1$, $v = 0$, $y = 1$)의 결론이고 전제 $t_4$, $t_5$가 앞에 있다.

따라서 $\langle t_1, \dots, t_6 \rangle$은 형성열이고, 마지막 항이 $\langle e_2, \operatorname{code}(2), 1 \rangle$이므로 [[kleene-t-predicate|클리니의 T 관계]]의 정의에 의해 $\mathrm{T}(e_2, \operatorname{code}(2), s)$, 곧 $\mathrm{T}_1(e_2, 2, s)$이다.

[[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $\operatorname{last}(s) = \operatorname{code}(t_6)$이고, 같은 항목의 (3)의 (iii)에 의해 $(\operatorname{code}(t_6))_3 = 1$이므로 $\mathrm{U}(s) = 1$이다. 클리니의 T 관계의 (3)에 의해 $\operatorname{den}(e_2)(2) = 1$이고, 앞 문제에서 $\operatorname{den}(e_2) = \operatorname{pred}$이므로 $\operatorname{pred}(2) = 1$과 맞는다.

순서를 바꾼 열에서도 $t_1$, $t_3$, $t_5$는 $B_{\mathrm{E}}$의 원소이고, $t_2$의 전제 $t_1$, $t_4$의 전제 $t_2, t_3$, $t_6$의 전제 $t_4, t_5$가 모두 앞에 있으므로 형성열이다. 마지막 항도 $t_6$이므로 $\mathrm{T}_1(e_2, 2, s')$이다. 둘째 항이 다르므로 유한열의 부호의 (1)에 의해 $s' \ne s$이다. 같은 계산의 기록이 둘 이상일 수 있지만, 클리니의 T 관계의 (3)에 의해 $\mathrm{U}(s') = 1$로 값은 같다.
:::

:::exercise[값보다 큰 기록]
1. $\mathrm{T}(e, x, s)$이면 $\mathrm{U}(s) < s$임을 보여라.
2. $f$가 $1$자리 재귀 함수이고 $e$가 $f = \llbracket e \rrbracket_1$인 수일 때, $r(n) = \mu s\, [\mathrm{T}_1(e, n, s)]$인 $1$자리 함수 $r$이 재귀 함수이고 모든 $n$에서 $f(n) < r(n)$임을 보여라.
3. 2에서 모든 $n$에서 $r(n) \le b(n)$인 $1$자리 원시 재귀 함수 $b$가 있으면 $f$는 원시 재귀 함수임을 보여라.
4. $f(n) = \operatorname{ack}(n, n)$일 때, $f = \llbracket e \rrbracket_1$인 어떤 수 $e$를 잡아도 2의 $r$은 원시 재귀 함수가 아님을 보여라.
:::

:::solution
**1.** [[kleene-t-predicate|클리니의 T 관계]]의 정의에 의해 형성열 $\langle t_1, \dots, t_r \rangle$($r \ge 1$)과 $y$가 있어 $t_r = \langle e, x, y \rangle$이고 $s = \operatorname{code}(\langle c_1, \dots, c_r \rangle)$, $c_i = \operatorname{code}(t_i)$이다. [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $\operatorname{last}(s) = c_r$이고, (3)의 (iii)에 의해 $\mathrm{U}(s) = (c_r)_3 = y$이다. (2)의 (i)에 의해 기호열의 성분은 그 부호보다 작으므로 $y < \operatorname{code}(t_r) = c_r$이고 $c_r < s$이다. 따라서 $\mathrm{U}(s) < s$이다.

**2.** $f$가 전역이므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 모든 $n$에서 $\mathrm{T}_1(e, n, s)$인 $s$가 있다. $\langle n, s \rangle$의 관계 $\mathrm{T}_1(e, n, s)$는 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이다(클리니의 T 관계의 (1)의 $\mathrm{T}_1$에 $\operatorname{Const}^2_e$, $\operatorname{Proj}^2_1$, $\operatorname{Proj}^2_2$를 대입한다). [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6)에 의해 $r$은 재귀 함수이다. $\mathrm{T}_1(e, n, r(n))$이므로 클리니 표준형 정리의 (1)과 1에 의해 $f(n) = \mathrm{U}(r(n)) < r(n)$이다.

**3.** 2에 의해 $\mathrm{T}_1(e, n, s)$인 $s \le b(n)$이 있다($s = r(n)$). [[bounded-minimization|유계 최소화]]의 (5)에 의해 $n$에서 값이 $\mu s \le b(n)\, [\mathrm{T}_1(e, n, s)]$인 함수는 원시 재귀 함수이고 그 값은 $r(n)$이다. 클리니의 T 관계의 (1)에 의해 $\mathrm{U}$는 원시 재귀 함수이므로 $f = \operatorname{Comp}_1(\mathrm{U}, r)$은 원시 재귀 함수이다.

**4.** [[ackermann-function-is-recursive|아커만 함수는 재귀 함수이다]]의 (6)에 의해 $f$는 재귀 함수이고 원시 재귀 함수가 아니다. $r$이 원시 재귀 함수이면 3을 $b = r$로 써서 $f$가 원시 재귀 함수가 되어 모순이다. 따라서 $r$은 원시 재귀 함수가 아닌 재귀 함수이다. 대각선의 기록은 어느 표기로 계산하든 원시 재귀 함수로 크기를 미리 누를 수 없다.
:::

:::exercise[합성을 계산하는 원시 재귀 함수]
$2$자리 함수 $\operatorname{cmp}$를 $\operatorname{cmp}(a, b) = \operatorname{code}(3, 1, a, \operatorname{code}(\langle b \rangle))$로 정한다.

1. $\operatorname{cmp}$가 원시 재귀 함수임을 보여라.
2. 모든 수 $a$, $b$에서 $\llbracket \operatorname{cmp}(a, b) \rrbracket_1 = \operatorname{Comp}_1(\llbracket a \rrbracket_1, \llbracket b \rrbracket_1)$임을 보여라.
3. $u = \operatorname{code}(1, 1)$일 때 $\llbracket \operatorname{cmp}(u, u) \rrbracket_1$과 $\llbracket \operatorname{cmp}(u, \operatorname{code}(2, 2, 1)) \rrbracket_1$을 구하라.
:::

:::solution
**1.** [[code-of-finite-sequence|유한열의 부호]]의 (4)에 의해, 길이 $4$인 기호열에서 값이 그 부호인 $4$자리 함수 $c_4$와 길이 $1$인 기호열에서 값이 그 부호인 $1$자리 함수 $c_1$은 원시 재귀 함수이다.
$$
\begin{aligned}
\operatorname{cmp} = \operatorname{Comp}_2\bigl(&c_4, \operatorname{Const}^2_3, \\
&\operatorname{Const}^2_1, \operatorname{Proj}^2_1, \\
&\operatorname{Comp}_2(c_1, \operatorname{Proj}^2_2)\bigr)
\end{aligned}
$$
이므로 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이다.

**2.** $e = \operatorname{cmp}(a, b)$로 둔다. 유한열의 부호의 (3)의 (iii)에 의해 $(e)_1 = 3$, $(e)_2 = 1$, $(e)_3 = a$, $(e)_4 = \operatorname{code}(\langle b \rangle)$이고 $\operatorname{lh}((e)_4) = 1$, $((e)_4)_1 = b$이다.

*$a$와 $b$가 둘 다 $1$자리 표기일 때.* [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 합성 표기 규칙($m = 1$, $n = 1$)에 의해 $e$는 $1$자리 표기이고, 같은 항목의 (3)에 의해 $\operatorname{den}(e) = \operatorname{Comp}_1(\operatorname{den}(a), \operatorname{den}(b))$이다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 세 $\operatorname{den}$을 모두 $\llbracket \cdot \rrbracket_1$로 바꿀 수 있다.

*그렇지 않을 때.* $e$가 표기라 하자. $B_{\mathrm{N}}$의 원소의 첫째 성분은 $0$, $1$, $2$이고 표기의 (1)의 (iii), (iv)의 첫째 성분은 $4$, $5$이므로, $e$는 (1)의 (ii)의 꼴이다. 같은 항목의 (1)에 의해 그때 $n = (e)_2 = 1$, $f = (e)_3 = a$, $m = \operatorname{lh}((e)_4) = 1$, $g_1 = ((e)_4)_1 = b$이고, $a$는 $1$자리 표기, $b$는 $1$자리 표기여야 하므로 가정에 어긋난다. 따라서 $e$는 표기가 아니고 클리니 표준형 정리의 (2)에 의해 $\llbracket e \rrbracket_1 = \emptyset$이다. 한편 $a$나 $b$ 가운데 $1$자리 표기가 아닌 것의 $\llbracket \cdot \rrbracket_1$은 같은 정리의 (2)에 의해 $\emptyset$이므로, [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 (2)에 의해 우변도 $\emptyset$이다.

**3.** [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)에 의해 $u$는 $\operatorname{Succ}$를 나타내는 $1$자리 표기이므로 2에 의해 $\llbracket \operatorname{cmp}(u, u) \rrbracket_1 = \operatorname{Comp}_1(\operatorname{Succ}, \operatorname{Succ})$, 곧 $x$에서 값이 $x + 2$인 함수이다. $\operatorname{code}(2, 2, 1)$은 $2$자리 표기이고 $1$자리 표기가 아니므로 $\llbracket \operatorname{code}(2, 2, 1) \rrbracket_1 = \emptyset$이고, 2에 의해 $\llbracket \operatorname{cmp}(u, \operatorname{code}(2, 2, 1)) \rrbracket_1 = \emptyset$이다.
:::

:::exercise[y번 거듭 적용하는 표기]
$1$자리 원시 재귀 함수 $\sigma$로서, 모든 수 $a$에서 $\sigma(a)$가 $2$자리 표기이고, 모든 $x$, $y$에서 다음을 만족하는 것이 있음을 보여라.

- $\llbracket \sigma(a) \rrbracket_2(x, 0)$은 정의되고 값이 $x$이다.
- $\llbracket \sigma(a) \rrbracket_2$가 $\langle x, y + 1 \rangle$에서 정의되는 것은 정확히 $\langle x, y \rangle$에서 정의되고 $\llbracket a \rrbracket_1$이 그 값 $v$에서 정의될 때이고, 그때 값은 $\llbracket a \rrbracket_1(v)$이다.

그리고 $u = \operatorname{code}(1, 1)$일 때 $\llbracket \sigma(u) \rrbracket_2$와 $\llbracket \sigma(0) \rrbracket_2$를 구하라.
:::

:::solution
[[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)에 의해 $\operatorname{Univ}_1$은 $2$자리 부분 재귀 함수이다. [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)를 $1$을 $1$로, $2$를 $4$로 보내는 함수 $\{1, 2\} \to \{1, 2, 3, 4\}$로 쓰면, $\langle a, x, y, t \rangle$에서 정의되는 것이 정확히 $\operatorname{Univ}_1$이 $\langle a, t \rangle$에서 정의될 때이고 그때 값이 $\operatorname{Univ}_1(a, t)$인 $4$자리 부분함수 $G$는 부분 재귀 함수이다. 같은 항목의 (1)에 의해 $H = \operatorname{Rec}(\operatorname{Proj}^2_2, G)$는 $3$자리 부분 재귀 함수이다. [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 원시 재귀의 (i), (ii)와 보편 부분 재귀 함수의 정의($\operatorname{Univ}_1(a, t) = \llbracket a \rrbracket_1(t)$)에 의해
- $H(a, x, 0) = \operatorname{Proj}^2_2(a, x) = x$이다.
- $H$가 $\langle a, x, y + 1 \rangle$에서 정의되는 것은 정확히 $\langle a, x, y \rangle$에서 정의되고 $\llbracket a \rrbracket_1$이 $H(a, x, y)$에서 정의될 때이고, 그때 $H(a, x, y + 1) = \llbracket a \rrbracket_1(H(a, x, y))$이다.

[[s-m-n-theorem|s-m-n 정리]]의 (5)를 $m = 1$, $n = 2$로 쓰면, $1$자리 원시 재귀 함수 $\sigma$가 있어 모든 $a$에서 $\sigma(a)$는 $2$자리 표기이고, $\llbracket \sigma(a) \rrbracket_2$가 $\langle x, y \rangle$에서 정의되는 것은 정확히 $H$가 $\langle a, x, y \rangle$에서 정의될 때이며 그때 값이 $H(a, x, y)$이다. 위의 두 성질이 곧 문제의 두 조건이다.

**$a = u$.** [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)과 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket u \rrbracket_1 = \operatorname{Succ}$는 전역이므로, $y$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\llbracket \sigma(u) \rrbracket_2$는 모든 $\langle x, y \rangle$에서 정의되고 값이 $x + y$이다. 곧 덧셈이다.

**$a = 0$.** $0$은 표기가 아니다. [[code-of-finite-sequence|유한열의 부호]]의 (1)에 의해 $\operatorname{code}(s) = 0$인 것은 $s = \varepsilon$뿐인데, [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)의 네 경우의 수는 모두 길이 $2$ 이상인 기호열의 부호이기 때문이다. 클리니 표준형 정리의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset$이다. 따라서 $\llbracket \sigma(0) \rrbracket_2$는 $\langle x, 0 \rangle$에서 값이 $x$이고, $\langle x, 1 \rangle$에서는 $\llbracket 0 \rrbracket_1$이 $x$에서 정의되지 않으므로 정의되지 않으며, 여러 변수 부분함수의 합성과 원시 재귀의 (3)의 (i)에 의해 $y \ge 1$인 어떤 $\langle x, y \rangle$에서도 정의되지 않는다. $0$은 표기가 아니지만 $\sigma(0)$은 표기이고, 그것은 $y = 0$인 곳에서만 정의되는 부분함수를 정한다.
:::
