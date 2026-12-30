---
title: 고정점 결합자
title_en: Fixed-Point Combinators
aliases: [람다 항의 고정점, 튜링의 고정점 결합자, 커리의 고정점 결합자, 람다 항의 재귀 방정식, fixed point combinator, Turing fixed point combinator, Curry's paradoxical combinator, Y combinator]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 모든 람다 항 F 에 FX 와 X 가 베타 동치인 항 X 가 있고, 그것을 F 에서 만들어 주는 닫힌 항이 있다. 튜링의 항은 머리 축약 정확히 두 걸음에 F(ΘF) 로 가고, 커리의 항은 베타 동치이지만 그쪽으로 축약되지는 않는다. 자기 자신을 부르는 식으로 항을 정할 때 쓴다.
requires: [lambda-term, renaming-and-simultaneous-substitution, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, beta-normal-form, head-reduction-of-lambda-terms, standardization-theorem, church-numerals, booleans-and-pairs-as-lambda-terms, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "3.3절 Fixed points and recursive functions, Theorem 3.1, p.22; p.22–24; Exercise 10, Exercise 11, p.24"
    checked: original
    note: "(1)은 Theorem 3.1 과 그 증명의 항이고, 걸음의 수를 머리 축약으로 센 것이 다르다. (2)와 (3)은 출처의 연습문제 11 의 (a)와 (b)의 물음이다. (4)는 출처가 계승 함수로 설명하는 방정식 풀기(p.22–23)를 일반 항으로 적은 것이고, 예시 '계승을 되부르기로 적기' 는 그 계승 함수이다. 직관에서 x + 1 을 드는 것은 출처의 연습문제 10 과 같은 물음이다."
  - ref: open-logic-project-text
    loc: "Fixpoints 절, content/lambda-calculus/lambda-definability/fixpoints.tex:13–174; Fixed-Point Combinators 절, content/lambda-calculus/introduction/fixed-point-combinator.tex:12–38"
    checked: original
    note: "출처는 이 항목의 Θ 를 Y 라 부르고(65–71행), 이 항목의 𝖸 를 처치의 것으로 소개하며 𝖸g 가 g(𝖸g) 로 축약되지는 않는다고 말한다(157–174행). 이 항목의 (3)은 g 가 변수인 경우의 증명이다. 재귀 방정식은 139–155행에 있다. 예시 '계승을 되부르기로 적기' 는 출처의 계승(13–59행, 109–137행)과 같은 함수이고, 첫 확인 질문은 출처가 드는 끝없는 축약의 열(89–107행)을 다룬다. 둘째로 적은 절은 𝖸 를 커리의 것, Θ 를 튜링의 것이라 부른다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
변수 $v_n$, [[lambda-term|람다 항]], 순수한 항은 람다 항 항목의 것이고, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x_1 \cdots x_k.M$과 $M[N_1/x_1, \dots, N_k/x_k]$, $\mathsf{I}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것이고 $\to_{\mathrm h}^n$은 [[head-reduction-of-lambda-terms|머리 축약]]의 것이다. $F$, $X$, $M$과 $N_i$는 항이고 $k$, $n$은 수이다.

$FX =_\beta X$인 항 $X$를 항 $F$의 **고정점**(fixed point)이라 한다. 서로 다른 변수 $x$, $y$, $f$로
$$
\begin{gathered}
\mathsf{A} = \lambda xy.y(xxy), \quad \Theta = \mathsf{A}\mathsf{A}, \\
\mathsf{Y} = \lambda f.(\lambda x.f(xx))(\lambda x.f(xx))
\end{gathered}
$$
로 둔다. $\Theta$를 튜링의 고정점 결합자, $\mathsf{Y}$를 커리의 고정점 결합자라 한다. 둘은 변수를 어떻게 골라도 같은 닫힌 순수한 항이다. 다음이 성립한다.

1. (튜링) 모든 항 $F$에서 $\Theta F \to_{\mathrm h}^2 F(\Theta F)$이다. 따라서 $\Theta F$는 $F$의 고정점이고, 모든 항은 고정점을 갖는다.
2. (커리) 모든 항 $F$에서 $\mathsf{Y}F$와 $F(\mathsf{Y}F)$는 어떤 공통의 항으로 베타 축약되고, 따라서 $\mathsf{Y}F$는 $F$의 고정점이다.
3. ($\mathsf{Y}$는 축약으로는 가지 않는다) $n$이 수이면 $\mathsf{Y}v_n \twoheadrightarrow_\beta v_n(\mathsf{Y}v_n)$이 아니다.
4. (재귀 방정식) $h, x_1, \dots, x_k$가 서로 다른 변수이고 $M$이 항이라 하자. $H = \Theta(\lambda hx_1 \cdots x_k.M)$으로 두면 모든 항 $N_1, \dots, N_k$에서
   $$
   \begin{aligned}
   &HN_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^{k+3} M[H/h, N_1/x_1, \\
   &\qquad\qquad\quad \dots, N_k/x_k]
   \end{aligned}
   $$
   이다. $k = 0$이면 $H \to_{\mathrm h}^3 M[H/h]$이다. $M$이 순수한 항이면 $H$도 순수한 항이고, $\operatorname{FV}(M)$의 변수가 모두 $h, x_1, \dots, x_k$ 가운데 있으면 $H$는 닫힌 항이다.
5. (하나뿐이지 않다) 모든 항은 $\mathsf{I}$의 고정점이다. $\Theta\mathsf{I}$는 베타 정규형을 갖지 않는 $\mathsf{I}$의 고정점이다.
:::

:::english
Variables $v_n$, lambda terms and pure terms are as in "lambda term"; $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; $\lambda x_1 \cdots x_k.M$, $M[N_1/x_1, \dots, N_k/x_k]$ and $\mathsf{I}$ are as in "named abstraction". $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction" and $\to_{\mathrm h}^n$ is as in "head reduction". $F$, $X$, $M$ and the $N_i$ are terms and $k$, $n$ are numbers.

A term $X$ with $FX =_\beta X$ is called a **fixed point** of the term $F$. With different variables $x$, $y$, $f$, put
$$
\begin{gathered}
\mathsf{A} = \lambda xy.y(xxy), \quad \Theta = \mathsf{A}\mathsf{A}, \\
\mathsf{Y} = \lambda f.(\lambda x.f(xx))(\lambda x.f(xx)).
\end{gathered}
$$
$\Theta$ is called Turing's fixed-point combinator and $\mathsf{Y}$ Curry's fixed-point combinator. Both are closed pure terms that do not depend on the choice of variables. The following hold.

1. (Turing) For every term $F$, $\Theta F \to_{\mathrm h}^2 F(\Theta F)$. Hence $\Theta F$ is a fixed point of $F$, and every term has a fixed point.
2. (Curry) For every term $F$, the terms $\mathsf{Y}F$ and $F(\mathsf{Y}F)$ beta reduce to a common term, and hence $\mathsf{Y}F$ is a fixed point of $F$.
3. ($\mathsf{Y}$ does not get there by reduction) If $n$ is a number, then $\mathsf{Y}v_n \twoheadrightarrow_\beta v_n(\mathsf{Y}v_n)$ does not hold.
4. (Recursion equations) Let $h, x_1, \dots, x_k$ be different variables and $M$ a term. If $H = \Theta(\lambda hx_1 \cdots x_k.M)$, then for all terms $N_1, \dots, N_k$,
   $$
   \begin{aligned}
   &HN_1 \cdots N_k \\
   &\quad \to_{\mathrm h}^{k+3} M[H/h, N_1/x_1, \\
   &\qquad\qquad\quad \dots, N_k/x_k].
   \end{aligned}
   $$
   If $k = 0$, this says $H \to_{\mathrm h}^3 M[H/h]$. If $M$ is a pure term, so is $H$; if all variables of $\operatorname{FV}(M)$ are among $h, x_1, \dots, x_k$, then $H$ is a closed term.
5. (Not unique) Every term is a fixed point of $\mathsf{I}$. $\Theta\mathsf{I}$ is a fixed point of $\mathsf{I}$ with no beta normal form.
:::

## 직관

"자기 자신을 불러서 정한다"는 말은 람다 항에서 곧바로 쓸 수 없습니다. 항은 유한한 기호열이라 자기 자신을 부분으로 품을 수 없기 때문입니다. 대신 자기를 만드는 방법을 품을 수는 있습니다. 설명서의 마지막 줄이 "이 설명서를 한 부 복사해 함께 건네라"이면, 설명서는 자기 자신을 품지 않고도 끝없이 이어집니다. $\mathsf{A}\mathsf{A}$에서 오른쪽의 $\mathsf{A}$가 복사할 원본이고 왼쪽의 $\mathsf{A}$가 그것을 읽는 사람입니다. $\mathsf{A} = \lambda xy.y(xxy)$는 원본 $x$를 두 번 써서 $xx$를 다시 만들고, 일할 항 $y$에게 넘깁니다.

(4)는 이것을 바로 쓸 수 있는 꼴로 적은 것입니다. "$h$를 부르는 식 $M$"을 적어 두면, $h$ 자리에 자기 자신이 들어간 식처럼 움직이는 항 $H$가 나옵니다. 걸음이 $k + 3$이라고 정확히 적은 것은, 되부를 때마다 머리 축약이 실제로 나아간다는 것을 알려 주기 때문입니다. 끝나지 않는 계산이 정말 끝나지 않는다는 것은 이렇게 걸음을 세어 보입니다.

수의 함수 $x + 1$에는 고정점이 없는데 $\mathsf{suc}$에는 고정점이 있습니다. 모순은 아닙니다. $\Theta\,\mathsf{suc}$가 처치 숫자와 베타 동치가 아닐 뿐입니다.

## 증명

:::idea
$\Theta F = \mathsf{A}\mathsf{A}F$를 두 걸음 줄이면 $F$의 인수 자리에 $\mathsf{A}\mathsf{A}F$가 다시 나옵니다. (3)은 $\mathsf{Y}v_n$에서 갈 수 있는 항을 모두 적어 확인합니다.
:::

:::hint
(4)는 (1)을 $F = \lambda hx_1 \cdots x_k.M$에 쓰고 인수를 덧붙인 것입니다.
:::

:::hint
(3)에서 $v_n(\mathsf{Y}v_n)$은 머리가 변수이고 인수가 하나입니다. $\mathsf{Y}v_n$에서 갈 수 있는 항 가운데 그런 꼴은 어떤 것인가요?
:::

:::proof
머리 축약의 진술을 "머리의 (5)", 베타 축약의 진술을 "베타의 (1)"처럼 인용한다. $\mathsf{A} = \lambda\lambda(v_0(v_1v_1v_0))$이고 $\mathsf{Y} = \lambda(BB)$, $B = \lambda(v_1(v_0v_0))$이라는 것은 이름 있는 추상화의 정의를 풀면 나온다. 그래서 변수를 어떻게 골라도 같은 항이고, 자유 변수가 없고 상수가 없다.

**(1)** $\mathsf{A}$는 닫힌 항이므로 머리의 (5)에 의해 $\mathsf{A}\mathsf{A}F \to_{\mathrm h}^2 F(\mathsf{A}\mathsf{A}F)$이다. 머리 축약은 베타 축약이므로 $\Theta F =_\beta F(\Theta F)$이다.

**(2)** $\mathsf{Y}F \to_\beta (BB)[F] = CC$이고, 여기서 $C = B[F] = \lambda(\operatorname{ren}_{\mathsf{s}}(F)(v_0v_0))$이다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 정의에서 $(F \cdot v){\uparrow}$의 $1$에서의 값이 $\operatorname{ren}_{\mathsf{s}}(F)$이기 때문이다. $\operatorname{ren}_{\mathsf{s}}(F)[C] = F$이므로 $CC \to_\beta F(CC)$이다. 따라서 $\mathsf{Y}F \twoheadrightarrow_\beta F(CC)$이고, $F(\mathsf{Y}F) \to_\beta F(CC)$이다. 두 항은 $F(CC)$로 가므로 베타 동치이다.

**(3)** (2)에서 $F = v_n$으로 두고 $C = \lambda(v_{n+1}(v_0v_0))$, $W = CC$로 쓴다. 거듭 적용의 표기는 [[church-numerals|처치 숫자]]의 것이다. 항의 집합
$$
\begin{aligned}
T &= \{(\lambda(v_0^{\,j}(BB)))v_n : j \ge 0\} \\
&\quad \cup \{v_n^{\,j}W : j \ge 0\}
\end{aligned}
$$
를 생각한다. $j = 0$이면 $(\lambda(BB))v_n = \mathsf{Y}v_n$이므로 $\mathsf{Y}v_n \in T$이다.

$T$의 항에서 베타 축약의 한 걸음으로 가는 항은 모두 $T$의 항이다. $B$와 $C$는 [[beta-normal-form|베타 정규형]]이므로 베타의 (1)에 의해 $BB$에서 갈 수 있는 곳은 $(v_1(v_0v_0))[B] = v_0(BB)$ 하나이고, $CC$에서 갈 수 있는 곳은 $v_n(CC)$ 하나이다. 앞의 등식에서는 $v_1[B] = v_0$을 썼다. 머리가 변수인 항의 걸음은 인수 안에서만 일어나므로(베타의 (3)) $v_0^{\,j}(BB)$에서 가는 곳은 $v_0^{\,j+1}(BB)$ 하나, $v_n^{\,j}W$에서 가는 곳은 $v_n^{\,j+1}W$ 하나이다. $(\lambda(v_0^{\,j}(BB)))v_n$에서는 추상화의 본체를 줄이면 $j$가 $j + 1$이 되고, 바깥의 레덱스를 줄이면
$$(v_0^{\,j}(BB))[v_n] = v_n^{\,j}(CC) = v_n^{\,j}W$$
이다. 모두 $T$의 항이다. 따라서 $\mathsf{Y}v_n \twoheadrightarrow_\beta P$이면 $P \in T$이다.

$v_n(\mathsf{Y}v_n) \in T$라 하자. 왼쪽 성분이 추상화가 아니므로 어떤 $j \ge 0$에서 $v_n^{\,j}W$와 같고, $W$의 왼쪽 성분은 추상화이므로 $j \ge 1$이다. 유일한 읽기에 의해 $\mathsf{Y}v_n = v_n^{\,j-1}W$이다. $\mathsf{Y}v_n$의 왼쪽 성분은 추상화이므로 $j - 1 = 0$이고 $\mathsf{Y}v_n = CC$인데, 오른쪽 성분이 변수 $v_n$과 추상화 $C$로 다르다. 모순이다.

**(4)** $L = \lambda hx_1 \cdots x_k.M$으로 두면 $H = \Theta L$이다. (1)과 머리의 (3), (5)에 의해
$$
\begin{aligned}
&HN_1 \cdots N_k \\
&\quad \to_{\mathrm h}^2 LHN_1 \cdots N_k \\
&\quad \to_{\mathrm h}^{k+1} M[H/h, N_1/x_1, \\
&\qquad\qquad\quad \dots, N_k/x_k]
\end{aligned}
$$
이다. $\Theta$는 닫힌 순수한 항이므로 나머지는 이름 있는 추상화의 (2)와 (7)에서 나온다.

**(5)** $\mathsf{I}X \to_\beta X$이므로 첫 문장이 성립한다. (1)에 의해 $\Theta\mathsf{I} \to_{\mathrm h}^2 \mathsf{I}(\Theta\mathsf{I}) \to_{\mathrm h} \Theta\mathsf{I}$이다. 곧 $\Theta\mathsf{I} \to_{\mathrm h}^3 \Theta\mathsf{I}$이므로 [[mathematical-induction|귀납법]]에 의해 모든 $n$에서 $\Theta\mathsf{I} \to_{\mathrm h}^{3n} \Theta\mathsf{I}$이고, 이 열의 앞부분을 잡으면 $\Theta\mathsf{I}$에서 시작하는 길이 $n$인 머리 축약의 열이 있다. [[standardization-theorem|표준화 정리]]의 (4)에 의해 $\Theta\mathsf{I}$는 베타 정규형을 갖지 않는다.
:::

## 예시와 반례

:::example[자기 자신을 돌려주는 항]
$X\,N =_\beta X$가 모든 항 $N$에서 성립하는 닫힌 항을 찾아봅시다. (4)를 $k = 1$, $M = h$로 쓰면 $H = \Theta(\lambda hx.h)$이고 $HN \to_{\mathrm h}^4 H$입니다. 무엇을 받아도 버리고 자기 자신이 되는 항입니다.
:::

:::example[계승을 되부르기로 적기]
$$
\begin{aligned}
H &= \Theta\bigl(\lambda hx.\mathsf{Z}\,x\,\overline{1} \\
&\qquad (\mathsf{mul}\,x(h(\mathsf{pred}\,x)))\bigr)
\end{aligned}
$$
로 두면 $H\,\overline{0} =_\beta \overline{1}$이고 $H\,\overline{n+1} =_\beta \mathsf{mul}\,\overline{n+1}(H\,\overline{n})$입니다. $\mathsf{Z}$는 첫 인수가 $\overline{0}$이면 둘째를, 다른 처치 숫자이면 셋째를 고르는 항이고 $\mathsf{pred}$는 앞의 수를 주는 항입니다([[booleans-and-pairs-as-lambda-terms|참·거짓과 짝을 나타내는 람다 항]]). 그래서 $H\,\overline{n}$은 $n$의 계승의 처치 숫자와 베타 동치입니다.
:::

:::counterexample[고정점이 정규형을 갖지 않는 경우와 갖는 경우]
고정점이라고 해서 모두 끝나지 않는 계산은 아닙니다. $F = \lambda x.\overline{5}$의 고정점 $\Theta F$는 $F(\Theta F) \to_\beta \overline{5}$이므로 정규형을 갖습니다. 한편 $\Theta\mathsf{I}$는 (5)에 의해 정규형이 없습니다.
:::

## 확인 질문

:::check[$\Theta F$는 $F$가 무엇이든 끝없는 베타 축약의 열을 갖는가?]
그렇습니다. $\Theta F \twoheadrightarrow_\beta F(\Theta F) \twoheadrightarrow_\beta F(F(\Theta F))$처럼 안쪽의 $\Theta F$를 계속 줄이면 모든 $n$에서 $\Theta F$가 $n$걸음 넘게 줄어듭니다. 정규형이 있는지는 다른 문제입니다. $F = \lambda x.\overline{5}$이면 정규형 $\overline{5}$가 있습니다.
:::

:::check[$XX =_\beta \mathsf{K}X$를 만족하는 $X$를 하나 찾으면?]
$X = \mathsf{K}$로 두면 양변이 모두 $\mathsf{K}\mathsf{K}$로 같은 항입니다. 자기 자신이 나오는 방정식이라고 해서 늘 고정점 결합자가 필요한 것은 아닙니다. (4)가 주는 것은 방정식을 푸는 하나의 방법입니다.
:::
