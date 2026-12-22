---
title: 직선 Re s = 1 위에서 제타 함수는 0이 아니다
title_en: The Zeta Function Has No Zeros on the Line Re s = 1
aliases: [제타 함수의 비소멸, "Re s = 1 위의 비소멸", nonvanishing of the zeta function on Re s = 1]
kind: theorem
field: number-theory
msc: ["11M06", "11N05"]
level: undergrad
summary: "실수부가 1 이상이고 1 이 아닌 모든 복소수에서 제타 함수의 값은 0 이 아니다. 1 + it 가 영점이면 3-4-1 부등식의 왼쪽이 1 의 오른쪽 가까이에서 음수가 되기 때문이다."
requires: [regularized-zeta-function, zeta-continuation, three-four-one-inequality, regularized-zeta-near-the-line, right-half-plane, complex-derivative, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "Theorem 6.1 과 그 증명, pp.11–12; Remark 6.3, p.12; Remark 8.4, p.14"
    checked: original
    note: "출처는 1 + it (t ≠ 0)가 영점이라 두고 f(s) = ζ³(s)ζ⁴(s + it)ζ(s + 2it) 를 본다. s = 1 에서 위수 3 인 극보다 위수가 적어도 4 인 영점이 세므로 특이점이 제거가능하고 f(1) = 0 이라 log|f(s)| → −∞ 인데, 3-4-1 부등식에서는 log|f(s)| ≥ 0 이 나와 모순이다. 이 항목은 같은 세 점과 같은 부등식을 log|ζ| 대신 −ζ′/ζ 에 쓰고, 극과 영점의 위수를 v 를 곱한 극한으로 읽는다. Remark 6.3 은 Re s > 1 의 결과와 합쳐 Re s ≥ 1 전체의 비소멸을 말한다. 둘째 확인 질문이 묻는 것, 곧 직선의 왼쪽 반평면까지 영점이 없는지는 Remark 8.4 가 다룬다."
  - ref: mathlib4-zeta
    loc: "LFunction_ne_zero_of_not_quadratic_or_ne_one, Nonvanishing.lean:359–387; LFunction_ne_zero_of_re_eq_one, 391–400; riemannZeta_ne_zero_of_one_le_re, 417–421"
    checked: original
    note: "출처의 riemannZeta_ne_zero_of_one_le_re 는 1 ≤ Re s 인 모든 s 에서 0 이 아니라고 하며 s = 1 도 포함한다. 주석은 s = 1 에서의 값을 'junk value' 라 부른다. 이 사이트의 ζ 는 1 에서 정해지지 않으므로 (3)에서 s = 1 을 뺀다. 증명은 디리클레 지표의 L-함수에 대해 세 함수의 곱의 크기를 견주는 것이다."
  - ref: hol-light-prime-number-theorem
    loc: "ZETA_NONZERO, pnt.ml:757–844; NEARZETA_NONZERO, 846–854"
    checked: original
    note: "ZETA_NONZERO 는 1 ≤ Re s 에서 ζ(s) ≠ 0 이고 s = 1 을 포함한다(출처의 riemann_zeta 는 1 에서도 값을 갖는다). NEARZETA_NONZERO 는 (s − 1)ζ(s) 에 해당하는 함수가 1 ≤ Re s 에서 0 이 아니라는 것으로 (2)와 같다. 앞의 주석은 'Nice proof from Bak & Newman.' 이고, 지수가 3, 4, 2 인 부등식을 쓴다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
함수 $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$는 [[regularized-zeta-function|함수 Z]], 제타 함수 $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$는 [[zeta-continuation|제타 함수의 연장]]의 것이다. $\operatorname{Re}$와 $i$는 [[complex-number]], 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 다음이 성립한다.

1. (**직선 위의 비소멸**) $t$가 $0$이 아닌 실수이면 $\zeta(1 + it) \ne 0$이다.
2. (함수 $\mathsf{Z}$) $1 \le \operatorname{Re} s$인 모든 복소수 $s$에서 $\mathsf{Z}(s) \ne 0$이다. $s = 1$도 포함한다.
3. (제타 함수) $1 \le \operatorname{Re} s$이고 $s \ne 1$인 모든 복소수 $s$에서 $\zeta(s) \ne 0$이다.
:::

:::english
The function $\mathsf{Z} : \mathbb{H}_0 \to \mathbb{C}$ and the zeta function $\zeta : \mathbb{H}_0 - \{1\} \to \mathbb{C}$ are those of the entry on the function $\mathsf{Z}$ and the entry on the continuation of the zeta function. $\operatorname{Re}$ and $i$, and the convention of writing a real number in place of a complex number, are those of the entries on complex numbers and the field of complex numbers. The following hold.

1. (**Nonvanishing on the line**) If $t$ is a real number other than $0$, then $\zeta(1 + it) \ne 0$.
2. (The function $\mathsf{Z}$) $\mathsf{Z}(s) \ne 0$ for every complex number $s$ with $1 \le \operatorname{Re} s$. This includes $s = 1$.
3. (The zeta function) $\zeta(s) \ne 0$ for every complex number $s$ with $1 \le \operatorname{Re} s$ and $s \ne 1$.
:::

## 직관

$1 < \operatorname{Re} s$에서는 급수의 셈만으로 $\zeta(s) \ne 0$을 압니다. 직선 $\operatorname{Re} s = 1$ 위에서는 그 셈을 쓸 수 없으므로, 오른쪽에서 직선으로 다가가며 살핍니다.

$1 + it$가 중복도 $m$인 영점이라고 해 봅시다. 오른쪽으로 $v$만큼 떨어진 점에서 $-\zeta'/\zeta$는 $-m/v$쯤으로 크게 음수가 됩니다. 한편 $1$은 극이므로 $1 + v$에서 $-\zeta'/\zeta$는 $1/v$쯤으로 크게 양수가 됩니다. 3-4-1 부등식은 이 둘과 $1 + v + 2it$에서의 값을 $3 : 4 : 1$로 섞으면 음수가 될 수 없다고 말합니다. 빚과 저금을 정해진 비율로 합친 장부가 늘 $0$ 이상이어야 하는 것과 같습니다. 극이 내는 몫은 $3/v$뿐인데 영점은 적어도 $4/v$를 빼 가고, $1 + 2it$는 극이 아니므로 보태지 못합니다. 장부와 다른 점은 이 셈이 $v$가 작을 때 어림으로만 맞는다는 것이고, 증명은 그 어긋남을 $\varepsilon$으로 누릅니다.

$t \ne 0$은 $1 + it$와 $1 + 2it$가 극 $1$이 아니라는 데에 쓰입니다. 중복도가 정수라는 것과 $3 < 4$도 쓰입니다.

## 증명

"연장 (n)"은 [[zeta-continuation|제타 함수의 연장]]의, "극한 (n)"은 [[regularized-zeta-near-the-line|Z 의 영점과 로그 도함수의 극한]]의 번호이고, 수 $m_a$는 뒤의 항목의 것입니다.

:::idea
$1$, $1 + it$, $1 + 2it$의 오른쪽 $v$만큼 떨어진 점에서 3-4-1 부등식에 $v$를 곱하고 $v$를 작게 하면 $3 - 4m - m' \ge 0$이 된다.
:::

:::hint
$v \cdot \dfrac{1}{(1 + v + it) - 1} = \dfrac{v}{v + it}$이다. $t \ne 0$이면 $v$가 작을 때 이 수의 크기는 얼마 이하인가?
:::

:::hint
$3 - 4m - m'$은 정수이다. 이 수가 $-1$보다 크다는 것만 보여도 충분하다.
:::

:::proof
**1의 증명.** $t$를 $0$이 아닌 실수라 하고
$$
m = m_{1 + it}, \quad m' = m_{1 + 2it}
$$
로 둔다. 두 점은 실수부가 $1$이므로 [[right-half-plane|오른쪽 반평면]] $\mathbb{H}_0$에 속하고, 허수부 $t$, $2t$가 $0$이 아니므로 $1$이 아니다. 극한 (1)에 의해 $m$과 $m'$은 $0$ 이상인 정수이고 $m_1 = 0$이다.

*$v$를 고르기.* $\varepsilon = \tfrac{1}{13}$로 둔다. 극한 (3)을 세 점 $a = 1$, $1 + it$, $1 + 2it$에 이 $\varepsilon$으로 쓰면 양의 실수 $\eta_1$, $\eta_2$, $\eta_3$을 얻는다. $v$를 $\eta_1$, $\eta_2$, $\eta_3$, $\varepsilon|t|$ 넷보다 모두 작은 양의 실수로 하나 잡는다. 그러면 세 점 $a$에서 $\mathsf{Z}(a + v) \ne 0$이고 $v\,\mathsf{Z}'(a + v)/\mathsf{Z}(a + v)$와 $m_a$의 차의 절댓값은 $\varepsilon$보다 작다.

*세 점에서의 어림.* $s$가 $1 + v$, $1 + v + it$, $1 + v + 2it$ 가운데 하나이면 $1 < \operatorname{Re} s$이므로 연장 (7)에 의해
$$
\begin{aligned}
-v\,\frac{\zeta'(s)}{\zeta(s)} &= \frac{v}{s - 1} \\
&\quad - v\,\frac{\mathsf{Z}'(s)}{\mathsf{Z}(s)}
\end{aligned}
$$
이다. 이 왼쪽을 $s$의 차례로 $p_1$, $p_2$, $p_3$이라 하자.

- $s = 1 + v$이면 $v/(s - 1) = 1$이고 $m_1 = 0$이므로 $|p_1 - 1| < \varepsilon$이다.
- $s = 1 + v + it$이면 $s - 1 = v + it$이다. [[modulus-of-complex-number]]의 (6)에 의해 $|v + it| \ge |t| > 0$이므로 $|v/(s - 1)| \le v/|t| < \varepsilon$이다. 따라서 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)에 의해 $|p_2 + m| < 2\varepsilon$이다.
- $s = 1 + v + 2it$이면 같은 까닭으로 $|v/(s - 1)| \le v/(2|t|) < \varepsilon$이고 $|p_3 + m'| < 2\varepsilon$이다.

*부등식.* $1 < 1 + v$이므로 [[three-four-one-inequality|3-4-1 부등식]]의 (2)를 $u = 1 + v$로 쓰고 양수 $v$를 곱하면
$$
\begin{aligned}
0 &\le 3\operatorname{Re} p_1 + 4\operatorname{Re} p_2 \\
&\quad + \operatorname{Re} p_3
\end{aligned}
$$
이다. 여기서 $1 < \operatorname{Re} s$에서의 $\zeta$와 $\zeta'$은 연장 (1)과 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 넓힌 함수의 것과 같다. [[modulus-of-complex-number]]의 (6)에 의해 복소수의 실수부의 절댓값은 그 절댓값 이하이므로
$$
\begin{aligned}
\operatorname{Re} p_1 &< 1 + \varepsilon, \\
\operatorname{Re} p_2 &< -m + 2\varepsilon, \\
\operatorname{Re} p_3 &< -m' + 2\varepsilon
\end{aligned}
$$
이다. 합치면
$$
\begin{aligned}
0 &< 3 - 4m - m' + 13\varepsilon \\
&= 4 - 4m - m'
\end{aligned}
$$
이다. 곧 정수 $3 - 4m - m'$은 $-1$보다 크므로
$$
3 - 4m - m' \ge 0
$$
이다. $m \ge 1$이면 $m' \ge 0$이므로 왼쪽이 $-1$ 이하가 되어 모순이다. 따라서 $m = 0$이고, 극한 (1)에 의해 $\mathsf{Z}(1 + it) \ne 0$이다. 연장 (4)에 의해 $\zeta(1 + it) \ne 0$이다.

**2의 증명.** $1 < \operatorname{Re} s$이면 연장 (4)에 의해 $\mathsf{Z}(s) \ne 0$이다. $s = 1$이면 [[regularized-zeta-function|함수 Z]]의 (2)에 의해 $\mathsf{Z}(1) = 1$이다. 남은 경우는 $\operatorname{Re} s = 1$이고 $s \ne 1$인 때이다. 이때 $s = 1 + it$이고 $t$는 $0$이 아닌 실수이므로 (1)에 의해 $\zeta(s) \ne 0$이고, 연장 (4)에 의해 $\mathsf{Z}(s) \ne 0$이다.

**3의 증명.** (2)와 연장 (4)에서 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$t = 14$에서 세 항의 크기]
$v = 0.1$, $0.01$, $0.001$에서 증명의 $\operatorname{Re} p_1$, $\operatorname{Re} p_2$, $\operatorname{Re} p_3$을 계산하면 다음과 같습니다.

- $v = 0.1$: $0.944\ldots$, $-0.122\ldots$, $0.051\ldots$
- $v = 0.01$: $0.994\ldots$, $-0.0146\ldots$, $0.0054\ldots$
- $v = 0.001$: $0.9994\ldots$, $-0.0014\ldots$, $0.0005\ldots$

차례로 $1$, $0$, $0$에 다가가므로 $m = m' = 0$과 맞습니다. $|\zeta(1 + 14i)|$는 $0.3346\ldots$입니다.
:::

:::counterexample[3-4-1 부등식 대신 $1 + \cos x \ge 0$을 쓰면]
같은 셈으로 얻는 것은 $1 - m \ge 0$입니다. 이 부등식은 $m = 1$을 막지 못하므로 중복도가 $1$인 영점이 없다는 것을 알 수 없습니다. 영점의 몫에 곱하는 계수 $4$가 극의 몫에 곱하는 계수 $3$보다 커야 합니다.
:::

:::counterexample[$t = 0$에 같은 셈을 하면]
$t = 0$이면 세 점이 모두 $1 + v$이고 $p_1$, $p_2$, $p_3$이 모두 $1$에 다가갑니다. $v/(v + it)$가 $0$으로 가지 않고 늘 $1$이기 때문입니다. 부등식은 $3 + 4 + 1 \ge 0$이 되어 $m$에 대해 아무것도 말하지 않습니다. $s = 1$에서는 $\mathsf{Z}(1) = 1$을 따로 씁니다.
:::

## 확인 질문

:::check[$t$가 음수일 때도 증명이 그대로 되는가?]
됩니다. $t$는 $|v + it| \ge |t|$와 $v < \varepsilon|t|$에만 들어가고, 3-4-1 부등식의 (2)는 모든 실수 $t$에서 성립합니다. 켤레 $\zeta(\overline{s}) = \overline{\zeta(s)}$로 양수인 $t$에서 옮겨도 됩니다.
:::

:::check[이 정리에서 $1 - \delta < \operatorname{Re} s$인 모든 점에서 $\mathsf{Z}$가 $0$이 아닌 $\delta > 0$이 나오는가?]
나오지 않습니다. 직선 위의 점마다 $\mathsf{Z}$가 $0$이 아닌 원판은 있지만, 그 반지름은 점마다 다릅니다. 직선은 유계가 아니므로 이 정리만으로는 반지름들을 하나의 양수로 아래에서 누를 수 없습니다.
:::
