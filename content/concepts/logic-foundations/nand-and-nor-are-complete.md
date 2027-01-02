---
title: NAND와 NOR은 혼자서 완전하다
title_en: NAND and NOR Are Complete by Themselves
aliases: [배타적 논리합, 셰퍼 막대, 낸드, 노어, NAND, NOR, XOR, Sheffer stroke, Peirce arrow, universal gate]
kind: theorem
field: logic-foundations
msc: ["06E30", "03B05"]
level: undergrad
summary: 그리고의 부정인 NAND 하나만으로 모든 불 함수를 만들 수 있고, 또는의 부정인 NOR 하나만으로도 그렇다. 아니다, 그리고, 또는을 만드는 식과 두 값이 다른지를 NAND 네 개로 알아내는 방법을 보인다.
requires: [set, boolean-algebra, laws-of-boolean-algebra, duality-in-boolean-algebras, boolean-function, functionally-complete-set]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "The NAND function, lec_03_computation.md:788–805 (#univnandonethm), #xornandexample, lec_03_computation.md:850–862, #NANDuniversamthm, lec_03_computation.md:869–885, #norex, lec_03_computation.md:1175–1177, Biographical notes, lec_03_computation.md:1246; lec_03a_computing_every_function.md:477 (#NAND-univ-thm)"
    checked: original
    note: "NOT, AND, OR을 NAND로 만드는 (1)의 식과 XOR을 NAND 네 줄로 계산하는 (4)의 차례가 여기 있다. 출처는 XOR의 네 줄을 값을 모두 넣어 확인하라고 하고, 이 항목은 불 대수의 법칙으로 계산한다. NOR이 완전하다는 것은 출처의 연습문제이고, 이 항목은 쌍대 원리로 (1)에서 얻는다. 역사 절은 마지막의 Biographical notes를 따른다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "13.7절, S137.xml:138; 3.3절 소절 A Universal Operation, S33.xml:106–123, 연습문제 8번과 그 답, S33.xml:231–257"
    checked: original
    note: "XOR, NAND, NOR을 자주 쓰는 게이트로 소개하고 그 식을 적는다. 3.3절은 NAND와 진리표가 같은 연산을 Sheffer Stroke라 부르고, 연습문제 8번의 답은 부정, 논리곱, 논리합을 이 연산으로 적는다. (1)과 같은 방법이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathrm{BF}_n$과 변수 $x_i$는 [[boolean-function|불 함수의 불 대수]]의 것이다. 불 함수를 연산으로 쓰는 것, $\mathrm{AND}$, $\mathrm{OR}$, $\mathrm{NOT}$, 완전하다는 말은 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 것이다. 연산의 집합이 완전하다는 것은 변수에서 시작하여 그 연산만 거듭 적용해 모든 불 함수를 만들 수 있다는 뜻이다. $\mathrm{BF}_2$의 원소
$$
\begin{aligned}
\mathrm{NAND} &= (x_1 \wedge x_2)', \\
\mathrm{NOR} &= (x_1 \vee x_2)', \\
\mathrm{XOR} &= (x_1 \wedge x_2') \vee (x_1' \wedge x_2)
\end{aligned}
$$
를 생각하자. $\mathrm{NAND}$는 두 값이 모두 $1$일 때만 $0$이고, $\mathrm{NOR}$은 두 값이 모두 $0$일 때만 $1$이며, $\mathrm{XOR}$은 두 값이 서로 다를 때만 $1$이다. $\mathrm{XOR}$을 **배타적 논리합**(exclusive or)이라 한다. $c, d \in \{0, 1\}$에 대하여 $\mathrm{XOR}(c, d)$를 $c \oplus d$로, $f, g \in \mathrm{BF}_n$에 대하여 $\mathrm{XOR}(f, g)$를 $f \oplus g$로도 쓴다.

다음이 성립한다. 아래에서 $n \ge 1$은 정수이고 $f, g \in \mathrm{BF}_n$이다.

1. (NAND로 만들기)
   - (i) $f' = \mathrm{NAND}(f, f)$이다.
   - (ii) $t = \mathrm{NAND}(f, g)$이면 $f \wedge g = \mathrm{NAND}(t, t)$이다.
   - (iii) $p = \mathrm{NAND}(f, f)$이고 $q = \mathrm{NAND}(g, g)$이면 $f \vee g = \mathrm{NAND}(p, q)$이다.
2. (NOR로 만들기)
   - (i) $f' = \mathrm{NOR}(f, f)$이다.
   - (ii) $t = \mathrm{NOR}(f, g)$이면 $f \vee g = \mathrm{NOR}(t, t)$이다.
   - (iii) $p = \mathrm{NOR}(f, f)$이고 $q = \mathrm{NOR}(g, g)$이면 $f \wedge g = \mathrm{NOR}(p, q)$이다.
3. $\{\mathrm{NAND}\}$는 완전하고, $\{\mathrm{NOR}\}$도 완전하다.
4. (NAND 네 번으로 XOR) 차례로
   $$
   \begin{aligned}
   t &= \mathrm{NAND}(f, g), \\
   u &= \mathrm{NAND}(f, t), \\
   v &= \mathrm{NAND}(g, t)
   \end{aligned}
   $$
   라 하면 $f \oplus g = \mathrm{NAND}(u, v)$이다. $t$를 한 번 만들어 두 번 쓰면 $\mathrm{NAND}$를 네 번 적용해 $f \oplus g$를 얻는다.
:::

:::english
$\mathrm{BF}_n$ and the variables $x_i$ are as defined earlier, as are the use of Boolean functions as operations, $\mathrm{AND}$, $\mathrm{OR}$, $\mathrm{NOT}$, and completeness. A set of operations is complete when every Boolean function can be built from the variables by applying only those operations repeatedly. Consider the elements
$$
\begin{aligned}
\mathrm{NAND} &= (x_1 \wedge x_2)', \\
\mathrm{NOR} &= (x_1 \vee x_2)', \\
\mathrm{XOR} &= (x_1 \wedge x_2') \vee (x_1' \wedge x_2)
\end{aligned}
$$
of $\mathrm{BF}_2$. $\mathrm{NAND}$ is $0$ only when both values are $1$, $\mathrm{NOR}$ is $1$ only when both values are $0$, and $\mathrm{XOR}$ is $1$ only when the two values differ; it is called **exclusive or**. We also write $c \oplus d$ for $\mathrm{XOR}(c, d)$ with $c, d \in \{0, 1\}$, and $f \oplus g$ for $\mathrm{XOR}(f, g)$ with $f, g \in \mathrm{BF}_n$.

The following hold, where $n \ge 1$ is an integer and $f, g \in \mathrm{BF}_n$.

1. (building with NAND)
   - (i) $f' = \mathrm{NAND}(f, f)$.
   - (ii) If $t = \mathrm{NAND}(f, g)$, then $f \wedge g = \mathrm{NAND}(t, t)$.
   - (iii) If $p = \mathrm{NAND}(f, f)$ and $q = \mathrm{NAND}(g, g)$, then $f \vee g = \mathrm{NAND}(p, q)$.
2. (building with NOR)
   - (i) $f' = \mathrm{NOR}(f, f)$.
   - (ii) If $t = \mathrm{NOR}(f, g)$, then $f \vee g = \mathrm{NOR}(t, t)$.
   - (iii) If $p = \mathrm{NOR}(f, f)$ and $q = \mathrm{NOR}(g, g)$, then $f \wedge g = \mathrm{NOR}(p, q)$.
3. $\{\mathrm{NAND}\}$ is complete, and so is $\{\mathrm{NOR}\}$.
4. (XOR by four NANDs) If
   $$
   \begin{aligned}
   t &= \mathrm{NAND}(f, g), \\
   u &= \mathrm{NAND}(f, t), \\
   v &= \mathrm{NAND}(g, t),
   \end{aligned}
   $$
   then $f \oplus g = \mathrm{NAND}(u, v)$.
   Building $t$ once and using it twice, one obtains $f \oplus g$ by applying $\mathrm{NAND}$ four times.
:::

## 직관

부품이 한 종류뿐인 상자로 무엇이든 만들 수 있을까요? 부품이 "둘 다 올라가 있지만 않으면 켜진다"는 $\mathrm{NAND}$라면 그렇습니다. 두 입력선을 한데 묶어 같은 값 $f$를 넣으면 "$f$와 $f$가 둘 다 $1$이지만 않으면 $1$", 곧 $f'$이 됩니다. 부정을 얻었으니 $\mathrm{NAND}$의 결과를 한 번 더 뒤집어 "그리고"를 얻고, 드 모르간 법칙으로 "또는"을 얻습니다.

힘은 부품 안에 부정이 들어 있다는 데에서 옵니다. "그리고"나 "또는"은 같은 값 둘을 넣으면 그 값을 그대로 내놓지만 $\mathrm{NAND}$와 $\mathrm{NOR}$은 뒤집어 내놓습니다.

$\mathrm{NOR}$의 이야기는 $\mathrm{NAND}$의 이야기를 거울에 비춘 것입니다. $\vee$와 $\wedge$를 맞바꾸면 $(f \wedge g)'$이 $(f \vee g)'$이 되고, 불 대수의 등식은 그렇게 바꾸어도 등식입니다. 그래서 (1)을 증명하면 (2)는 계산하지 않아도 나옵니다.

## 증명

:::idea
$\mathrm{NAND}(f, g) = (f \wedge g)'$을 풀어 적고 멱등법칙, 여원의 여원, 드 모르간 법칙을 씁니다. $\mathrm{NOR}$은 쌍대 원리로 옮깁니다.
:::

:::hint
$f \wedge f = f$입니다. $\mathrm{NAND}$의 두 자리에 같은 함수를 넣어 보세요.
:::

:::hint
(4)에서는 먼저 $f \wedge t$를 간단히 하세요. $t = f' \vee g'$입니다.
:::

:::proof
"법칙 ($k$)"는 [[laws-of-boolean-algebra|불 대수의 법칙]]의 ($k$)를 가리킨다. 불 함수를 연산으로 쓴다는 정의와 연산이 점마다 계산된다는 것에 의해 $\mathrm{NAND}(f, g) = (f \wedge g)'$이고 $\mathrm{NOR}(f, g) = (f \vee g)'$이다.

**(1)의 증명.** 아무 불 대수의 원소 $f$, $g$에 대하여 다음이 성립한다.

- (i) $(f \wedge f)' = f'$이다(법칙 (1)).
- (ii) $t = (f \wedge g)'$이면 $(t \wedge t)' = t' = f \wedge g$이다(법칙 (1), (5)).
- (iii) $((f \wedge f)' \wedge (g \wedge g)')' = (f' \wedge g')' = (f')' \vee (g')' = f \vee g$이다(법칙 (1), (6), (5)).

불 대수 $\mathrm{BF}_n$에서 읽으면 (1)이다.

**(2)의 증명.** 위의 세 등식을 식으로 풀어 적으면
$$
\begin{gathered}
(f \wedge f)' = f', \\
((f \wedge g)' \wedge (f \wedge g)')' = f \wedge g, \\
((f \wedge f)' \wedge (g \wedge g)')' = f \vee g
\end{gathered}
$$
이고, 이것들은 모든 불 대수의 모든 원소 $f$, $g$에서 성립한다. 따라서 [[duality-in-boolean-algebras|불 대수의 쌍대 원리]]의 (3)에 의해 $\vee$와 $\wedge$를 맞바꾼
$$
\begin{gathered}
(f \vee f)' = f', \\
((f \vee g)' \vee (f \vee g)')' = f \vee g, \\
((f \vee f)' \vee (g \vee g)')' = f \wedge g
\end{gathered}
$$
도 모든 불 대수의 모든 원소에서 성립한다. $\mathrm{BF}_n$에서 읽으면 (2)이다.

**(3)의 증명.** (1)의 (i)을 $f = x_1 \in \mathrm{BF}_1$에 쓰면 $\mathrm{NOT} = x_1'$은 $x_1$에 $\mathrm{NAND}$를 적용해 얻는다. (1)의 (ii)를 $x_1, x_2 \in \mathrm{BF}_2$에 쓰면 $\mathrm{AND} = x_1 \wedge x_2$는 변수에 $\mathrm{NAND}$를 두 번 적용해 얻는다. 따라서 [[functionally-complete-set|함수적으로 완전한 연산의 집합]]의 (5)에 의해 $\{\mathrm{NAND}\}$는 완전하다. 마찬가지로 (2)의 (i)과 (ii)에 의해 $\mathrm{NOT}$과 $\mathrm{OR}$을 $\mathrm{NOR}$만으로 얻으므로 같은 항목의 (5)에 의해 $\{\mathrm{NOR}\}$은 완전하다.

**(4)의 증명.** 드 모르간 법칙에 의해 $t = f' \vee g'$이다(법칙 (6)). 법칙 (8)에 의해
$$
\begin{aligned}
f \wedge t &= f \wedge (f' \vee g') = f \wedge g', \\
g \wedge t &= g \wedge (g' \vee f') = g \wedge f'
\end{aligned}
$$
이다. 따라서 법칙 (6)과 (5)에 의해
$$
\begin{aligned}
\mathrm{NAND}(u, v) &= ((f \wedge t)' \wedge (g \wedge t)')' \\
&= (f \wedge t) \vee (g \wedge t) \\
&= (f \wedge g') \vee (f' \wedge g) \\
&= f \oplus g
\end{aligned}
$$
이다. 적용한 $\mathrm{NAND}$는 $t$, $u$, $v$를 만들 때와 마지막의 네 번이다.
:::

## 예시와 반례

:::example[네 줄의 계산을 값으로 확인하기]
(4)의 $t$, $u$, $v$를 $f = x_1$, $g = x_2$일 때 네 점에서 계산합니다.

| $x_1$ | $x_2$ | $t$ | $u$ | $v$ | $\mathrm{NAND}(u, v)$ |
|:---:|:---:|:---:|:---:|:---:|:---:|
| $0$ | $0$ | $1$ | $1$ | $1$ | $0$ |
| $0$ | $1$ | $1$ | $1$ | $0$ | $1$ |
| $1$ | $0$ | $1$ | $0$ | $1$ | $1$ |
| $1$ | $1$ | $0$ | $1$ | $1$ | $0$ |

마지막 칸은 두 값이 다를 때만 $1$입니다. 표의 셋째 줄을 읽으면, $x_1 = 1$, $x_2 = 0$일 때 $t = (1 \wedge 0)' = 1$, $u = (1 \wedge 1)' = 0$, $v = (0 \wedge 1)' = 1$이고 $(0 \wedge 1)' = 1$입니다.
:::

:::example[조건문을 NAND 두 번으로]
$f' \vee g$는 $(f \wedge g')'$이므로 $\mathrm{NAND}(f, g') = \mathrm{NAND}(f, \mathrm{NAND}(g, g))$입니다. $g'$ 대신 $t = \mathrm{NAND}(f, g)$를 넣어도 됩니다. 위의 증명에서 본 대로 $f \wedge t = f \wedge g'$이므로 $\mathrm{NAND}(f, t) = (f \wedge g')' = f' \vee g$입니다. 어느 쪽이든 두 번이면 됩니다.
:::

:::counterexample[NAND에는 결합법칙이 없다]
$\wedge$와 $\vee$는 괄호를 옮겨도 되지만 $\mathrm{NAND}$는 그렇지 않습니다. 세 값 $0, 0, 1$에서
$$
\begin{aligned}
&\mathrm{NAND}(\mathrm{NAND}(0, 0), 1) \\
&\qquad = \mathrm{NAND}(1, 1) = 0, \\
&\mathrm{NAND}(0, \mathrm{NAND}(0, 1)) \\
&\qquad = \mathrm{NAND}(0, 1) = 1
\end{aligned}
$$
입니다. 그래서 $\mathrm{NAND}$를 여러 번 쓴 식에서는 괄호를 줄이면 안 되고, "세 입력의 NAND"인 $(x_1 \wedge x_2 \wedge x_3)'$은 $\mathrm{NAND}(\mathrm{NAND}(x_1, x_2), x_3)$과 다른 함수입니다. 앞의 것의 $(0, 0, 1)$에서의 값은 $1$입니다.
:::

## 역사와 맥락

Boaz Barak의 교재는 $\mathrm{NAND}$ 하나로 충분하다는 것을 셰퍼(Sheffer)가 보였고 퍼스(Peirce)의 더 앞선 글에도 나온다고 적고 있습니다.

## 확인 질문

:::check[상수함수 1과 0을 NAND만으로 만들려면 어떻게 할까요?]
$\mathrm{NAND}(x_1, \mathrm{NAND}(x_1, x_1)) = (x_1 \wedge x_1')' = 0' = 1$입니다. 이것을 $e$라 하면 $\mathrm{NAND}(e, e) = e' = 0$입니다. 차례로 두 번, 세 번 적용했습니다.
:::

:::check[(4)의 네 번의 계산에서 NAND를 모두 NOR로 바꾸면 어떤 함수가 될까요?]
$(f \oplus g)'$, 곧 두 값이 **같을 때만** $1$인 함수입니다. $s = \mathrm{NOR}(f, g) = f' \wedge g'$, $p = \mathrm{NOR}(f, s)$, $q = \mathrm{NOR}(g, s)$라 하면
$$
\begin{aligned}
\mathrm{NOR}(p, q) &= (f \vee s) \wedge (g \vee s) \\
&= (f \wedge g) \vee s \\
&= (f \wedge g) \vee (f' \wedge g')
\end{aligned}
$$
입니다. 둘째 등호는 분배법칙입니다. 값으로 보면 $f = g$일 때 $1$, $f \ne g$일 때 $0$입니다.
:::
