---
written_by: Claude
status: reviewed
sources:
  - ref: selinger-lambda-calculus
    loc: "연습문제 7 (b), p.21 — 문제 '정의역을 좁히기'의 2와 '두 항을 함께 푸는 재귀'의 2와 같은 대상(짝수인지를 나타내는 항)"
  - ref: selinger-lambda-calculus
    loc: "연습문제 11 (c), p.24 — 문제 '고정점 결합자를 만드는 고정점'과 같은 발상(커리와 튜링의 것이 아닌 고정점 결합자를 찾는다)"
added: 2026-12-30
---

:::exercise[숫자를 숫자에 적용하기]
1. $n \ge 1$이면 $\overline{n}\,\overline{m} =_\beta \overline{m^n}$임을 보여라.
2. $\overline{3}\,\overline{2}\,\overline{2}$와 $\overline{3}(\overline{2}\,\overline{2})$는 각각 어느 처치 숫자와 베타 동치인가?
3. $a, b \ge 1$이고 $c \ge 2$일 때, $\overline{a}\,\overline{b}\,\overline{c} =_\beta \overline{a}(\overline{b}\,\overline{c})$인 $a$, $b$를 모두 구하라.
:::

:::solution
[[church-numerals|처치 숫자]]의 진술을 "숫자의 (4)"처럼 인용한다.

**1.** $\mathsf{exp} = \lambda ab.ba$이므로 [[beta-reduction|베타 축약]]의 (9)에 의해 $\mathsf{exp}\,\overline{m}\,\overline{n} \to_\beta^2 \overline{n}\,\overline{m}$이다. $n \ge 1$이면 숫자의 (4)에 의해 왼쪽은 $\overline{m^n}$과 베타 동치이다.

**2.** 적용은 왼쪽부터 묶으므로 $\overline{3}\,\overline{2}\,\overline{2} = (\overline{3}\,\overline{2})\overline{2}$이다. 1에 의해
$$
\begin{aligned}
(\overline{3}\,\overline{2})\overline{2} &=_\beta \overline{2^3}\,\overline{2} =_\beta \overline{2^8} = \overline{256}, \\
\overline{3}(\overline{2}\,\overline{2}) &=_\beta \overline{3}\,\overline{2^2} =_\beta \overline{4^3} = \overline{64}
\end{aligned}
$$
이다.

**3.** $b^a \ge 1$이므로 1에 의해 왼쪽은 $\overline{b^a}\,\overline{c} =_\beta \overline{c^{(b^a)}}$이고, 오른쪽은 $\overline{a}\,\overline{c^b} =_\beta \overline{c^{ba}}$이다. 숫자의 (2)에 의해 둘이 베타 동치인 것은 정확히 $c^{(b^a)} = c^{ba}$일 때이고, $c \ge 2$이므로 정확히 $b^a = ba$, 곧 $b^{a-1} = a$일 때이다.

- $a = 1$이면 $b^0 = 1$이므로 모든 $b$에서 성립한다.
- $a \ge 2$이고 $b = 1$이면 $1 = a$가 되어 성립하지 않는다.
- $a = 2$이면 $b = 2$일 때만 성립한다.
- $a \ge 3$이고 $b \ge 2$이면 $b^{a-1} \ge 2^{a-1} > a$이므로 성립하지 않는다. $2^{a-1} > a$는 $a = 3$에서 $4 > 3$이고, $a$에서 성립하면 $2^a > 2a > a + 1$이라는 데서 나온다.

따라서 $a = 1$이거나 $a = b = 2$일 때이다. $c$와는 관계없다.
:::

:::exercise[부호를 적고 읽기]
1. $\#(\lambda(v_0v_0))$과 $\#\boldsymbol{\Omega}$를 구하라.
2. $203$은 어떤 항의 부호인가? $251$은 항의 부호인가?
3. $235 = \#M$인 항 $M$을 구하고, $\operatorname{lstep}(235)$를 구하라.
:::

:::solution
[[codes-of-lambda-terms|람다 항의 부호]]의 등식과, [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 (1)의 $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$을 쓴다. 특히
$$
\begin{gathered}
\#v_n = 2n, \\
\operatorname{ap}(a, b) = 4\operatorname{pair}(a, b) + 1, \\
\operatorname{la}(a) = 8a + 3
\end{gathered}
$$
이다. 짝짓기의 (2)에 의해 모든 수는 $\operatorname{pair}(a, b)$의 꼴로 정확히 한 가지로 쓰인다. $m + 1$을 $2$의 거듭제곱과 홀수의 곱으로 나누면 $a$와 $b$가 나온다.

**1.** $\#(v_0v_0) = \operatorname{ap}(0, 0) = 4 \cdot 0 + 1 = 1$이므로 $\#(\lambda(v_0v_0)) = 8 \cdot 1 + 3 = 11$이다. 또
$$\operatorname{pair}(11, 11) = 2^{11} \cdot 23 - 1 = 47103$$
이므로 $\#\boldsymbol{\Omega} = \operatorname{ap}(11, 11) = 4 \cdot 47103 + 1 = 188413$이다.

**2.** $204 = 2^2 \cdot 51$이므로 $203 = \operatorname{pair}(2, 25) = \operatorname{la}(25)$이다. $26 = 2 \cdot 13$이므로 $25 = \operatorname{pair}(1, 6)$이고, $7 = 2^0 \cdot 7$이므로 $6 = \operatorname{pair}(0, 3)$이다. 따라서 $25 = \operatorname{ap}(0, 3)$이다. $0 = \#v_0$이고 $3 = \operatorname{la}(0) = \#(\lambda v_0)$이므로
$$203 = \#\bigl(\lambda(v_0(\lambda v_0))\bigr)$$
이다.

$252 = 2^2 \cdot 63$이므로 $251 = \operatorname{pair}(2, 31)$이다. 이것이 항의 부호라면, 부호의 등식과 짝짓기의 (2)에 의해 추상화의 부호이고 $31$이 항의 부호여야 한다. 그런데 $32 = 2^5 \cdot 1$이므로 $31 = \operatorname{pair}(5, 0)$이다. 항의 부호는 왼쪽 성분이 $0$, $1$, $2$, $3$ 가운데 하나이므로 $31$은 항의 부호가 아니다. 따라서 $251$도 항의 부호가 아니다.

**3.** $236 = 2^2 \cdot 59$이므로 $235 = \operatorname{la}(29)$이고, $30 = 2 \cdot 15$이므로 $29 = \operatorname{pair}(1, 7)$이며, $8 = 2^3 \cdot 1$이므로 $7 = \operatorname{pair}(3, 0)$이다. 따라서 $29 = \operatorname{ap}(3, 0) = \#(\mathsf{I}v_0)$이고 $M = \lambda(\mathsf{I}v_0)$이다. 부호의 (1)에 의해 이런 $M$은 하나뿐이다.

[[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 (1)에 의해 $\lambda(\mathsf{I}v_0) \to_\ell \lambda v_0$이다. [[beta-equality-is-ce|베타 축약과 베타 동치의 계산 가능성]]의 (3)에 의해 $\operatorname{lstep}(235) = \#(\lambda v_0) = 3$이다.
:::

:::exercise[반으로 나눈 몫]
$n$을 $2$로 나눈 몫을 $q(n)$이라 하자. 변수 $p$, $a$로 닫힌 항 $\mathsf{step}'$과 $\mathsf{half}$를
$$
\begin{aligned}
\mathsf{step}' &= \lambda p.\langle\!\langle \mathsf{snd}\,p, \mathsf{suc}(\mathsf{fst}\,p) \rangle\!\rangle, \\
\mathsf{half} &= \lambda a.\mathsf{fst}\bigl(a\,\mathsf{step}'\,\langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle\bigr)
\end{aligned}
$$
로 둔다. $\mathsf{half}$가 $q$를 λ-정의함을 보여라.
:::

:::solution
[[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 진술을 "짝의 (3)", [[church-numerals|처치 숫자]]의 진술을 "숫자의 (3)"처럼 인용한다. 쓰인 항이 모두 닫힌 순수한 항이므로 [[named-abstraction|이름 있는 추상화]]의 (2), (7)과 짝의 (2)의 (i)에 의해 $\mathsf{half}$도 그렇다.

$q(0) = q(1) = 0$이고 $q(n + 2) = q(n) + 1$이다. $P_0 = \langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle$라 하고 모든 $n$에서
$$
\mathsf{step}'^nP_0 =_\beta \langle\!\langle \overline{q(n)}, \overline{q(n + 1)} \rangle\!\rangle
$$
임을 귀납법으로 보인다. $n = 0$이면 $q(0) = q(1) = 0$이므로 두 항이 같다. $n$에서 성립한다고 하고 오른쪽의 짝을 $P$라 하자. 짝의 (2)의 (ii)에 의해 $\mathsf{step}'P \to_\beta \langle\!\langle \mathsf{snd}\,P, \mathsf{suc}(\mathsf{fst}\,P) \rangle\!\rangle$이고, 짝의 (3)과 숫자의 (4)에 의해
$$
\begin{aligned}
\mathsf{snd}\,P &=_\beta \overline{q(n + 1)}, \\
\mathsf{suc}(\mathsf{fst}\,P) &=_\beta \mathsf{suc}\,\overline{q(n)} \\
&=_\beta \overline{q(n) + 1} = \overline{q(n + 2)}
\end{aligned}
$$
이다. 짝의 (2)의 (iii)에 의해 $\mathsf{step}'^{n+1}P_0 =_\beta \langle\!\langle \overline{q(n + 1)}, \overline{q(n + 2)} \rangle\!\rangle$이다.

숫자의 (3)과 짝의 (3)에 의해
$$
\begin{aligned}
\mathsf{half}\,\overline{n} &=_\beta \mathsf{fst}(\overline{n}\,\mathsf{step}'P_0) \\
&=_\beta \mathsf{fst}(\mathsf{step}'^nP_0) =_\beta \overline{q(n)}
\end{aligned}
$$
이다. $q$는 전역이므로 $\mathsf{half}$가 $q$를 λ-정의한다.
:::

:::exercise[같은 함수를 λ-정의하는 두 항]
$a$, $f$, $x$, $y$가 어느 두 개도 같지 않은 변수일 때
$$
\begin{gathered}
D_1 = \lambda afx.af(afx), \\
D_2 = \lambda af.a(\lambda y.f(fy))
\end{gathered}
$$
로 둔다.

1. $D_1$과 $D_2$가 모두 $n$에서 값이 $2n$인 $1$자리 함수를 λ-정의함을 보여라.
2. $D_1$과 $D_2$가 베타 동치도 베타–에타 동치도 아님을 보여라.
:::

:::solution
**1.** 두 항은 닫힌 순수한 항이다. $\overline{n}$은 닫힌 항이므로 $a$ 자리에 그대로 들어간다. [[church-numerals|처치 숫자]]의 진술을 "숫자의 (3)"처럼 인용한다.

숫자의 (3)과 (1)에 의해
$$
\begin{aligned}
D_1\,\overline{n} &\to_\beta \lambda fx.\overline{n}f(\overline{n}fx) \\
&\twoheadrightarrow_\beta \lambda fx.f^n(f^nx) \\
&= \lambda fx.f^{2n}x
\end{aligned}
$$
이고, 숫자의 (2)에 의해 이것은 $\overline{2n}$이다.

$L = \lambda y.f(fy)$라 하면 $x \notin \operatorname{FV}(L)$이므로 숫자의 (3)에 의해
$$D_2\,\overline{n} \to_\beta \lambda f.\overline{n}L \to_\beta \lambda fx.L^nx$$
이다. $L^nx \twoheadrightarrow_\beta f^{2n}x$임을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 항이 $x$이다. $n$에서 성립하면
$$
\begin{aligned}
L^{n+1}x &= L(L^nx) \\
&\twoheadrightarrow_\beta L(f^{2n}x) \\
&\to_\beta f(f(f^{2n}x)) \\
&= f^{2(n+1)}x
\end{aligned}
$$
이다. 따라서 $D_2\,\overline{n} \twoheadrightarrow_\beta \overline{2n}$이다.

**2.** 이름을 번호로 바꾸면
$$
\begin{gathered}
D_1 = \lambda\lambda\lambda\bigl(v_2v_1(v_2v_1v_0)\bigr), \\
D_2 = \lambda\lambda\bigl(v_1(\lambda(v_1(v_1v_0)))\bigr)
\end{gathered}
$$
이다. [[beta-normal-form|베타 정규형]]의 (2)에 의해 둘 다 베타 정규형이다. 에타 축약의 걸음도 없다. [[eta-reduction|에타 축약]]의 (1)에 의해 원자 항에서는 걸음이 없고, 적용에서 나가는 걸음은 성분 안에서 일어난다. 추상화 $\lambda M$에서 나가는 걸음은 $M$ 안에서 일어나거나 $M = \operatorname{ren}_{\mathsf{s}}(P)v_0$일 때의 것이다. 뒤의 경우 $M$은 오른쪽 성분이 $v_0$인 적용이다. 그런데 두 항에 있는 추상화의 몸통은 추상화이거나, 오른쪽 성분이 차례로 $v_2v_1v_0$, $\lambda(v_1(v_1v_0))$, $v_1v_0$인 적용이고, 이 셋은 모두 $v_0$이 아니다.

따라서 $D_1$과 $D_2$는 베타–에타 정규형이다. 겹친 $\lambda$ 셋으로 시작하는 $D_1$과 $\lambda$ 둘 뒤에 적용이 오는 $D_2$는 다른 항이므로, [[church-rosser-theorem-for-beta-eta|베타–에타 축약의 처치–로서 정리]]의 (4)에 의해 베타–에타 동치가 아니다. $=_\beta$는 $=_{\beta\eta}$에 포함되므로 베타 동치도 아니다.

두 항은 처치 숫자를 받으면 같은 일을 하지만 서로 베타 동치가 아니다. λ-정의는 처치 숫자가 아닌 인수에서의 일을 묻지 않는다.
:::

:::exercise[정의역을 좁히기]
닫힌 순수한 항 $F$가 $1$자리 부분함수 $f$를 λ-정의하고, 수의 집합 $A$와 닫힌 순수한 항 $C$가 다음을 만족한다고 하자. $n \in A$이면 $C\,\overline{n} =_\beta \overline{1}$이고, $n \notin A$인 수 $n$에서는 $C\,\overline{n} =_\beta \overline{0}$이다.

1. $f$가 $n$에서 정의되고 $n \in A$인 $n$에서만 정의되며 거기서 값이 $f(n)$인 부분함수를 $g$라 하자.
   $$G = \lambda x.\mathsf{Z}(Cx)\boldsymbol{\Omega}(Fx)$$
   가 $g$를 λ-정의함을 보여라.
2. 짝수에서만 정의되고 짝수 $n$에서 값이 $n/2$인 부분함수를 λ-정의하는 항을 적어라.
:::

:::solution
**1.** $G$는 닫힌 순수한 항이고 $G\,\overline{n} \to_\beta \mathsf{Z}(C\,\overline{n})\boldsymbol{\Omega}(F\,\overline{n})$이다. [[head-reduction-of-a-numeral-test|숫자로 가르기의 머리 축약]]을 $D = C\,\overline{n}$에 쓴다.

- $n \in A$이면 $D =_\beta \overline{1}$이므로 그 (2)에 의해 $G\,\overline{n} =_\beta F\,\overline{n}$이다. $f$가 $n$에서 정의되면 $F\,\overline{n} =_\beta \overline{f(n)} = \overline{g(n)}$이다. $f$가 $n$에서 정의되지 않으면 $F\,\overline{n}$이 베타 정규형을 갖지 않으므로 [[beta-normal-form|베타 정규형]]의 (4)에 의해 $G\,\overline{n}$도 갖지 않고, $g$도 $n$에서 정의되지 않는다.
- $n \notin A$이면 $D =_\beta \overline{0}$이므로 그 (1)에 의해 $G\,\overline{n} =_\beta \boldsymbol{\Omega}$이다. 베타 정규형의 (5)와 (4)에 의해 $G\,\overline{n}$은 베타 정규형을 갖지 않고, $g$는 $n$에서 정의되지 않는다.

어느 경우에나 [[lambda-definable-function|λ-정의]]의 두 조건이 성립한다.

**2.** 1을 $A$가 짝수 전체의 집합이고 $F = \mathsf{half}$인 경우에 쓴다. $\mathsf{half}$는 앞의 문제 "반으로 나눈 몫"의 항이고, 짝수 $n$에서 그 값은 $n/2$이다. $C$는
$$
\begin{gathered}
N = \lambda y.\mathsf{Z}\,y\,\overline{1}\,\overline{0}, \\
C = \lambda x.x\,N\,\overline{1}
\end{gathered}
$$
로 둔다. [[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 (4)에 의해 $N\,\overline{0} =_\beta \overline{1}$이고 $N\,\overline{1} =_\beta \overline{0}$이다. [[church-numerals|처치 숫자]]의 (3)에 의해 $C\,\overline{n} =_\beta N^n\,\overline{1}$이고, 귀납법으로 이것은 $n$이 짝수이면 $\overline{1}$, 홀수이면 $\overline{0}$과 베타 동치이다. 따라서 구하는 항은
$$\lambda x.\mathsf{Z}(Cx)\boldsymbol{\Omega}(\mathsf{half}\,x)$$
이다.
:::

:::exercise[두 항을 함께 푸는 재귀]
1. 모든 항 $F$, $G$에 대하여
   $$X =_\beta FXY, \quad Y =_\beta GXY$$
   인 항 $X$, $Y$가 있음을 보여라. $F$와 $G$가 닫힌 항이면 $X$와 $Y$도 닫힌 항으로 고를 수 있음을 보여라.
2. $n$이 짝수이면 $X\,\overline{n} =_\beta \mathsf{T}$, $Y\,\overline{n} =_\beta \mathsf{F}$이고 홀수이면 $X\,\overline{n} =_\beta \mathsf{F}$, $Y\,\overline{n} =_\beta \mathsf{T}$인 닫힌 항 $X$, $Y$를, 서로를 부르는 방정식으로 만들어라.
:::

:::solution
[[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]의 진술을 "짝의 (3)"처럼 인용한다.

**1.** $p$를 $F$와 $G$에 자유롭게 나오지 않는 변수라 하고([[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 (1)에 의해 있다)
$$
\begin{aligned}
W &= \lambda p.\langle\!\langle F(\mathsf{fst}\,p)(\mathsf{snd}\,p), \\
&\qquad\quad G(\mathsf{fst}\,p)(\mathsf{snd}\,p) \rangle\!\rangle, \\
P &= \Theta W, \\
X &= \mathsf{fst}\,P, \quad Y = \mathsf{snd}\,P
\end{aligned}
$$
로 둔다. [[fixed-point-combinators|고정점 결합자]]의 (1)에 의해 $P =_\beta WP$이다. $p$가 $F$와 $G$에 자유롭게 나오지 않으므로 [[substitution-lemma-for-lambda-terms|람다 항의 대입 보조정리]]의 (3)에 의해 $p$ 자리에 $P$를 넣어도 $F$와 $G$는 바뀌지 않고, 짝의 (2)의 (ii)에 의해
$$WP \to_\beta \langle\!\langle FXY, GXY \rangle\!\rangle$$
이다. 짝의 (3)에 의해
$$
\begin{aligned}
X &=_\beta \mathsf{fst}\,\langle\!\langle FXY, GXY \rangle\!\rangle \\
&=_\beta FXY, \\
Y &=_\beta \mathsf{snd}\,\langle\!\langle FXY, GXY \rangle\!\rangle \\
&=_\beta GXY
\end{aligned}
$$
이다. $F$와 $G$가 닫힌 항이면 [[named-abstraction|이름 있는 추상화]]의 (2)와 짝의 (2)의 (i)에 의해 $W$가 닫힌 항이고, $\Theta$, $\mathsf{fst}$, $\mathsf{snd}$도 닫힌 항이므로 $X$와 $Y$는 닫힌 항이다.

**2.** 1을 닫힌 항
$$
\begin{aligned}
F &= \lambda xyn.\mathsf{Z}\,n\,\mathsf{T}(y(\mathsf{pred}\,n)), \\
G &= \lambda xyn.\mathsf{Z}\,n\,\mathsf{F}(x(\mathsf{pred}\,n))
\end{aligned}
$$
에 쓴다($x$, $y$, $n$은 서로 다른 변수이다). [[beta-reduction|베타 축약]]의 (9)에 의해 모든 수 $m$에서
$$
\begin{gathered}
X\,\overline{m} =_\beta \mathsf{Z}\,\overline{m}\,\mathsf{T}(Y(\mathsf{pred}\,\overline{m})), \\
Y\,\overline{m} =_\beta \mathsf{Z}\,\overline{m}\,\mathsf{F}(X(\mathsf{pred}\,\overline{m}))
\end{gathered}
$$
이다. 짝의 (4)와 (5)에 의해
$$
\begin{gathered}
X\,\overline{0} =_\beta \mathsf{T}, \quad X\,\overline{m+1} =_\beta Y\,\overline{m}, \\
Y\,\overline{0} =_\beta \mathsf{F}, \quad Y\,\overline{m+1} =_\beta X\,\overline{m}
\end{gathered}
$$
이다. 주장은 $0$에서 성립하고, $m$에서 성립하면 $m$과 $m + 1$의 홀짝이 다르므로 $m + 1$에서도 성립한다.
:::

:::exercise[고정점 결합자를 만드는 고정점]
모든 항 $F$에서 $RF =_\beta F(RF)$인 항 $R$을 이 문제에서 고정점 결합자라 하자. $\mathsf{S}\mathsf{I}$는 $\mathsf{S}$를 $\mathsf{I}$에 적용한 항이다.

1. $R =_\beta \mathsf{S}\mathsf{I}R$이면 $R$은 고정점 결합자임을 보여라.
2. $R$이 고정점 결합자이면 $R =_{\beta\eta} \mathsf{S}\mathsf{I}R$임을 보여라.
3. $R$이 고정점 결합자이면 $R(\mathsf{S}\mathsf{I})$도 고정점 결합자임을 보여라.
:::

:::solution
[[beta-reduction|베타 축약]]의 (10)에 의해 모든 항 $R$, $F$에서
$$
\begin{aligned}
\mathsf{S}\mathsf{I}RF &\to_\beta^3 \mathsf{I}F(RF) \\
&\to_\beta F(RF)
\end{aligned}
\quad (*)
$$
이다.

**1.** $R =_\beta \mathsf{S}\mathsf{I}R$이면 베타 축약의 (2)와 $(*)$에 의해 $RF =_\beta \mathsf{S}\mathsf{I}RF =_\beta F(RF)$이다.

**2.** [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 (1)에 의해 $x \notin \operatorname{FV}(R)$인 변수 $x$가 있다. $\mathsf{S}$와 $\mathsf{I}$는 닫힌 항이므로 $x \notin \operatorname{FV}(\mathsf{S}\mathsf{I}R)$이다. 가정을 $F = x$에 쓰고 $(*)$를 쓰면
$$Rx =_\beta x(Rx) =_\beta \mathsf{S}\mathsf{I}Rx$$
이다. $=_\beta$는 $=_{\beta\eta}$에 포함되므로 $Rx =_{\beta\eta} \mathsf{S}\mathsf{I}Rx$이다. [[eta-reduction|에타 축약]]의 (6)에 의해 $=_{\beta\eta}$는 외연적이므로 $R =_{\beta\eta} \mathsf{S}\mathsf{I}R$이다.

**3.** $R' = R(\mathsf{S}\mathsf{I})$로 둔다. 가정을 $F = \mathsf{S}\mathsf{I}$에 쓰면
$$R' = R(\mathsf{S}\mathsf{I}) =_\beta \mathsf{S}\mathsf{I}(R(\mathsf{S}\mathsf{I})) = \mathsf{S}\mathsf{I}R'$$
이다. 1에 의해 $R'$은 고정점 결합자이다.

곧 고정점 결합자는 $\mathsf{S}\mathsf{I}$의 고정점과 (에타까지 쓰면) 같은 것이다. [[fixed-point-combinators|고정점 결합자]]의 (1)에 의해 $\Theta$에서 시작하면 $\Theta(\mathsf{S}\mathsf{I})$, $\Theta(\mathsf{S}\mathsf{I})(\mathsf{S}\mathsf{I})$, …가 모두 고정점 결합자이다.
:::
