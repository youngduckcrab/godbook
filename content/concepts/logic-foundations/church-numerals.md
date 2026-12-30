---
title: 처치 숫자
title_en: Church Numerals
aliases: [처치 수, 람다 항으로 나타낸 자연수, 숫자 항의 거듭 적용, Church numeral, Church encoding of numbers, numeral as an iterator]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 수 n 을 "주어진 함수를 n번 거듭 적용하는 일"로 나타낸 닫힌 람다 항이 처치 숫자이다. 처치 숫자는 서로 다른 베타 정규형이고, 다음 수와 덧셈과 곱셈과 거듭제곱을 하는 짧은 항이 있다. 거듭제곱의 항은 지수가 0 일 때 숫자를 주지 않는다.
requires: [lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, substitution-lemma-for-lambda-terms, beta-reduction, beta-normal-form, church-rosser-theorem, eta-reduction, head-reduction-of-lambda-terms, basic-primitive-recursive-functions, recursion-theorem, mathematical-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "3.2절 Natural numbers, p.20–21; Exercise 6, Exercise 7 (c), p.21"
    checked: original
    note: "출처는 fⁿx 와 숫자 n̄ = λfx.fⁿx, 항 succ, add, mult 를 정하고 succ n̄ 의 계산을 보인다. 𝗌𝗎𝖼, 𝖺𝖽𝖽, 𝗆𝗎𝗅 은 이 세 항과 같다. 덧셈과 곱셈의 확인은 연습문제 6 의 (b), (c)이고, 거듭제곱의 항을 찾는 것은 연습문제 7 의 (c)이다."
  - ref: open-logic-project-text
    loc: "Introduction 절, content/lambda-calculus/lambda-definability/introduction.tex:27–40; λ-definable Arithmetical Functions 절, content/lambda-calculus/lambda-definability/arithmetical-functions.tex:12–142; λ-definable Arithmetical Functions 절, content/lambda-calculus/introduction/lambda-definability.tex:18–27"
    checked: original
    note: "𝗌𝗎𝖼 과 𝖺𝖽𝖽 는 출처의 Succ, Add 와 같은 항이고, 𝗆𝗎𝗅 은 출처가 Mult 를 에타 축약으로 줄인 항이다(108–115행). 출처는 거듭제곱의 항이 에타 축약 없이는 지수 0 에서 맞지 않는다고 말하고(134–142행), 이 항목의 (4)는 그것을 증명한다. 예시 '숫자를 다른 항에 거듭 쓰기' 와 반례 '지수가 0 인 거듭제곱의 항' 의 고친 항은 출처의 둘째 덧셈 항(66행), 둘째 거듭제곱 항(121행)과 같은 발상이고, 둘째 확인 질문은 출처의 연습문제(48–54행)와 같은 물음이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, [[lambda-term|람다 항]], 순수한 항, 길이 $|M|$은 람다 항 항목의 것이고, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $\mathsf{s}$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x_1 \cdots x_k.M$과 $\mathsf{I}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_\eta$는 [[eta-reduction|에타 축약]]의 것, $\to_{\mathrm h}$는 [[head-reduction-of-lambda-terms|머리 축약]]의 것이다. $F$, $X$와 프라임을 붙인 것은 항이고 $m$, $n$은 수이다. $m^n$은 $m^0 = 1$, $m^{n+1} = m^n \cdot m$인 [[basic-primitive-recursive-functions|거듭제곱]]이다.

**거듭 적용.** 항 $F^nX$를 $n$에 대하여 [[recursion-theorem|재귀적으로]]
$$F^0X = X, \quad F^{n+1}X = F(F^nX)$$
로 정한다. $F^nX$는 전체가 한 덩어리의 표기이고 $F^n$만으로는 뜻이 없다. 다른 항의 인수로 올 때는 $M(F^nX)$처럼 괄호를 친다.

**처치 숫자.** 닫힌 항
$$\overline{n} = \lambda\lambda(v_1^{\,n}v_0)$$
을 수 $n$의 **처치 숫자**(Church numeral)라 한다. 상수 $\mathsf{c}_n$과는 다른 항이다.

**네 닫힌 항.** $a$, $b$, $f$, $x$를 차례로 변수 $v_0$, $v_1$, $v_2$, $v_3$이라 하고 다음과 같이 둔다.
$$
\begin{aligned}
\mathsf{suc} &= \lambda afx.f(afx), \\
\mathsf{add} &= \lambda abfx.af(bfx), \\
\mathsf{mul} &= \lambda abf.a(bf), \\
\mathsf{exp} &= \lambda ab.ba
\end{aligned}
$$

다음이 성립한다.

1. (거듭 적용의 성질) $F^m(F^nX) = F^{m+n}X$이고
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(F^nX) \\
   &\quad = \operatorname{sub}_\sigma(F)^n\operatorname{sub}_\sigma(X)
   \end{aligned}
   $$
   이며 $\operatorname{ren}_\xi$도 그렇다. $F \twoheadrightarrow_\beta F'$이고 $X \twoheadrightarrow_\beta X'$이면 $F^nX \twoheadrightarrow_\beta F'^nX'$이고, $\twoheadrightarrow_\beta$를 모두 $=_\beta$로 바꾸어도 성립한다.
2. (꼴) $\overline{n}$은 닫힌 순수한 베타 정규형이고 $|\overline{n}| = 2n + 3$이다. $f$, $x$가 서로 다른 변수이면 어떻게 골라도 $\overline{n} = \lambda fx.f^nx$이다. $\overline{n} =_\beta \overline{m}$이면 $n = m$이다.
3. (하는 일) 모든 항 $F$, $X$에서
   $$
   \begin{gathered}
   \overline{n}F \to_{\mathrm h} \lambda(\operatorname{ren}_{\mathsf{s}}(F)^nv_0), \\
   \overline{n}FX \to_{\mathrm h}^2 F^nX
   \end{gathered}
   $$
   이다. $x \notin \operatorname{FV}(F)$이면 첫 줄의 오른쪽은 $\lambda x.F^nx$이다.
4. (셈) $\mathsf{suc}$, $\mathsf{add}$, $\mathsf{mul}$, $\mathsf{exp}$는 닫힌 순수한 항이고
   $$
   \begin{gathered}
   \mathsf{suc}\,\overline{n} \twoheadrightarrow_\beta \overline{n+1}, \\
   \mathsf{add}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m+n}, \\
   \mathsf{mul}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m \cdot n}
   \end{gathered}
   $$
   이다. $n \ge 1$이면 $\mathsf{exp}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m^n}$이다. $n = 0$이면 $\mathsf{exp}\,\overline{m}\,\overline{0} \twoheadrightarrow_\beta \mathsf{I}$이고, $\mathsf{I}$는 어느 처치 숫자와도 베타 동치가 아니며, $\overline{1} \to_\eta \mathsf{I}$이다.
:::

:::english
Numbers, variables $v_n$, lambda terms, pure terms and the length $|M|$ are as in "lambda term"; $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $\mathsf{s}$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; $\lambda x_1 \cdots x_k.M$ and $\mathsf{I}$ are as in "named abstraction". $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction", beta normal forms as in "beta normal form", $\to_\eta$ as in "eta reduction", and $\to_{\mathrm h}$ as in "head reduction". $F$, $X$, with or without primes, are terms and $m$, $n$ are numbers. $m^n$ is the power with $m^0 = 1$ and $m^{n+1} = m^n \cdot m$.

**Iterated application.** The term $F^nX$ is defined by recursion on $n$:
$$F^0X = X, \quad F^{n+1}X = F(F^nX).$$
$F^nX$ is a single piece of notation, and $F^n$ alone has no meaning. When it is an argument of another term we write parentheses, as in $M(F^nX)$.

**Church numerals.** The closed term
$$\overline{n} = \lambda\lambda(v_1^{\,n}v_0)$$
is called the **Church numeral** of the number $n$. It is not the constant $\mathsf{c}_n$.

**Four closed terms.** Let $a$, $b$, $f$, $x$ be the variables $v_0$, $v_1$, $v_2$, $v_3$ in this order, and put
$$
\begin{aligned}
\mathsf{suc} &= \lambda afx.f(afx), \\
\mathsf{add} &= \lambda abfx.af(bfx), \\
\mathsf{mul} &= \lambda abf.a(bf), \\
\mathsf{exp} &= \lambda ab.ba.
\end{aligned}
$$

The following hold.

1. (Properties of iterated application) $F^m(F^nX) = F^{m+n}X$, and
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(F^nX) \\
   &\quad = \operatorname{sub}_\sigma(F)^n\operatorname{sub}_\sigma(X),
   \end{aligned}
   $$
   and likewise for $\operatorname{ren}_\xi$. If $F \twoheadrightarrow_\beta F'$ and $X \twoheadrightarrow_\beta X'$, then $F^nX \twoheadrightarrow_\beta F'^nX'$; the same holds with every $\twoheadrightarrow_\beta$ replaced by $=_\beta$.
2. (Shape) $\overline{n}$ is a closed pure beta normal form and $|\overline{n}| = 2n + 3$. For any choice of two different variables $f$, $x$ we have $\overline{n} = \lambda fx.f^nx$. If $\overline{n} =_\beta \overline{m}$, then $n = m$.
3. (What it does) For all terms $F$, $X$,
   $$
   \begin{gathered}
   \overline{n}F \to_{\mathrm h} \lambda(\operatorname{ren}_{\mathsf{s}}(F)^nv_0), \\
   \overline{n}FX \to_{\mathrm h}^2 F^nX.
   \end{gathered}
   $$
   If $x \notin \operatorname{FV}(F)$, the right-hand side of the first line is $\lambda x.F^nx$.
4. (Arithmetic) $\mathsf{suc}$, $\mathsf{add}$, $\mathsf{mul}$, $\mathsf{exp}$ are closed pure terms, and
   $$
   \begin{gathered}
   \mathsf{suc}\,\overline{n} \twoheadrightarrow_\beta \overline{n+1}, \\
   \mathsf{add}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m+n}, \\
   \mathsf{mul}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m \cdot n}.
   \end{gathered}
   $$
   If $n \ge 1$, then $\mathsf{exp}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \overline{m^n}$. If $n = 0$, then $\mathsf{exp}\,\overline{m}\,\overline{0} \twoheadrightarrow_\beta \mathsf{I}$; the term $\mathsf{I}$ is not beta equivalent to any Church numeral, and $\overline{1} \to_\eta \mathsf{I}$.
:::

## 직관

람다 계산에는 수가 없습니다. 그래서 수를 그 수가 하는 일로 나타냅니다. "세 번"이라는 말은 무엇을 할지 정해 주면 뜻이 생깁니다. 박수를 주면 박수 세 번이 되고, 한 걸음을 주면 세 걸음이 됩니다. $\overline{3} = \lambda fx.f(f(fx))$가 바로 이 말입니다. 할 일 $f$와 시작점 $x$를 받아 $f$를 세 번 합니다. 비유의 "할 일"이 첫째 인수, "시작점"이 둘째 인수입니다.

이렇게 보면 셈이 짧은 항이 되는 까닭이 보입니다. $m + n$번 하는 것은 $n$번 한 자리에서 시작해 $m$번 더 하는 것이고, $m \cdot n$번 하는 것은 "$n$번 하기"를 $m$번 하는 것입니다. $\mathsf{add}$와 $\mathsf{mul}$은 이 두 문장을 그대로 적은 항입니다.

$\overline{0}$은 할 일을 받고도 하지 않고 시작점을 그대로 돌려줍니다. $0$번 하는 경우가 경계이고, 거듭제곱에서 실제로 문제가 됩니다. $\mathsf{exp}\,\overline{m}\,\overline{n}$은 $\overline{n}\,\overline{m}$으로 가는데, $n = 0$이면 $\overline{m}$을 아예 쓰지 않으므로 결과가 $\mathsf{I} = \lambda x.x$입니다. $\overline{1} = \lambda fx.fx$와 $\mathsf{I}$는 인수를 주었을 때 하는 일이 같지만 항으로서는 다른 정규형입니다.

## 왜 성립하는가

:::remark[(1)–(4)의 증명]
이름 바꾸기와 동시 대입의 진술을 "대입의 (3)", [[composition-of-substitutions|대입의 합성 법칙]]의 진술을 "합성의 (7)", 베타 축약의 진술을 "베타의 (2)"처럼 인용한다. 귀납법은 [[mathematical-induction|수학적 귀납법]]이다.

**(1)** 첫 등식은 $m$에 대한 귀납법이다. $F^0(F^nX) = F^nX$이고 $F^{m+1}(F^nX) = F(F^m(F^nX)) = F(F^{m+n}X) = F^{m+1+n}X$이다. 둘째 등식은 $n$에 대한 귀납법이다. $n = 0$이면 양변이 $\operatorname{sub}_\sigma(X)$이고, $\operatorname{sub}_\sigma(F(F^nX)) = \operatorname{sub}_\sigma(F)\operatorname{sub}_\sigma(F^nX)$이므로 $n$에서 $n + 1$로 간다. $\operatorname{ren}_\xi$도 적용을 적용으로 보내므로 같은 계산이다. 마지막은 베타의 (2)와 $n$에 대한 귀납법에서 나온다.

**(2)** $v_1^{\,n}v_0$에 나오는 원자 항은 $v_0$과 $v_1$뿐이므로 $\overline{n}$은 순수한 항이고, $\operatorname{FV}(v_1^{\,n}v_0) \subseteq \{0, 1\}$이므로 $\operatorname{FV}(\overline{n}) = \emptyset$이다. 길이는 $|v_1^{\,0}v_0| = 1$, $|v_1^{\,n+1}v_0| = 1 + 1 + |v_1^{\,n}v_0|$에서 $|v_1^{\,n}v_0| = 2n + 1$이고, $\lambda$가 둘이므로 $|\overline{n}| = 2n + 3$이다. $v_1^{\,0}v_0 = v_0$은 베타 정규형이고 $v_1$은 추상화가 아니므로, 베타 정규형 항목의 (1)과 귀납법에 의해 $v_1^{\,n}v_0$은 베타 정규형이고 $\overline{n}$도 그렇다.

$f = v_i$, $x = v_j$, $i \ne j$라 하자. 이름 있는 추상화의 $\xi_j$에 대하여 $\xi_j(j) = 0$, $\xi_j(i) = i + 1$이므로 (1)에 의해 $\lambda x.f^nx = \lambda(v_{i+1}^{\,n}v_0)$이다. $\xi_i{\uparrow}(0) = 0$이고 $\xi_i{\uparrow}(i + 1) = \xi_i(i) + 1 = 1$이므로 $\operatorname{ren}_{\xi_i}(\lambda(v_{i+1}^{\,n}v_0)) = \lambda(v_1^{\,n}v_0)$이다. 따라서 $\lambda fx.f^nx = \overline{n}$이다.

$\overline{n} =_\beta \overline{m}$이면 둘 다 베타 정규형이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $\overline{n} = \overline{m}$이고, 길이가 같으므로 $n = m$이다.

**(3)** 머리 축약의 (1)에 의해 $\overline{n}F \to_{\mathrm h} (\lambda(v_1^{\,n}v_0))[F]$이다. 대입의 (3)에 의해 오른쪽은 $\sigma = F \cdot v$로 $\lambda(\operatorname{sub}_{\sigma{\uparrow}}(v_1^{\,n}v_0))$이고, $\sigma{\uparrow}(0) = v_0$, $\sigma{\uparrow}(1) = \operatorname{ren}_{\mathsf{s}}(F)$이므로 (1)에 의해 $\lambda(\operatorname{ren}_{\mathsf{s}}(F)^nv_0)$이다. 여기에 $X$를 적용하면 머리 축약의 (1)과 (3)에 의해
$$
\begin{aligned}
\overline{n}FX &\to_{\mathrm h} (\lambda(\operatorname{ren}_{\mathsf{s}}(F)^nv_0))X \\
&\to_{\mathrm h} (\operatorname{ren}_{\mathsf{s}}(F)^nv_0)[X]
\end{aligned}
$$
이다. 합성의 (7)에 의해 $\operatorname{ren}_{\mathsf{s}}(F)[X] = F$이고 $v_0[X] = X$이므로 마지막 항은 (1)에 의해 $F^nX$이다.

$x = v_j$이고 $x \notin \operatorname{FV}(F)$이면 $\xi_j$와 $\mathsf{s}$는 $\operatorname{FV}(F)$에서 같은 값을 가지므로, 자유 변수 항목의 (2)에 의해 $\operatorname{ren}_{\xi_j}(F) = \operatorname{ren}_{\mathsf{s}}(F)$이다. 그러므로 (1)에 의해 $\lambda x.F^nx = \lambda(\operatorname{ren}_{\mathsf{s}}(F)^nv_0)$이다.

**(4)** 네 항이 닫힌 순수한 항이라는 것은 이름 있는 추상화의 (2)와 (7)에서 나온다. $\overline{m}$, $\overline{n}$은 닫힌 항이므로, 아래에서 $a$, $b$ 자리에 넣을 때 [[substitution-lemma-for-lambda-terms|대입 보조정리]]의 (2)에 의해 $\lambda f$, $\lambda x$ 안으로 그대로 들어간다.

- (다음 수) $\mathsf{suc}\,\overline{n} \to_\beta \lambda fx.f(\overline{n}fx)$이고, (3)에 의해 $\overline{n}fx \twoheadrightarrow_\beta f^nx$이므로 $\lambda fx.f^{n+1}x = \overline{n+1}$로 간다.
- (덧셈) $\mathsf{add}\,\overline{m}\,\overline{n} \to_\beta^2 \lambda fx.\overline{m}f(\overline{n}fx)$이고, (3)을 두 번 쓰면 $\lambda fx.f^m(f^nx)$로 간다. (1)에 의해 이것은 $\overline{m+n}$이다.
- (곱셈) $\mathsf{mul}\,\overline{m}\,\overline{n} \to_\beta^2 \lambda f.\overline{m}(\overline{n}f)$이다. $L = \lambda x.f^nx$로 두면 (3)에 의해 $\overline{n}f \to_\beta L$이고, $x \notin \operatorname{FV}(L)$이므로 $\overline{m}L \to_\beta \lambda x.L^mx$이다. $L^mx \twoheadrightarrow_\beta f^{m \cdot n}x$를 $m$에 대한 귀납법으로 보인다. $m = 0$이면 양변이 $x$이다. $m$에서 성립하면 $L^{m+1}x = L(L^mx) \twoheadrightarrow_\beta L(f^{m \cdot n}x) \to_\beta f^n(f^{m \cdot n}x) = f^{(m+1) \cdot n}x$이다. 따라서 $\mathsf{mul}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \lambda fx.f^{m \cdot n}x$이다.
- (거듭제곱) $\mathsf{exp}\,\overline{m}\,\overline{n} \to_\beta^2 \overline{n}\,\overline{m} \to_\beta \lambda x.\overline{m}^{\,n}x$이다. $y$를 $x$와 다른 변수라 하고, $n \ge 1$이면 $\overline{m}^{\,n}x \twoheadrightarrow_\beta \lambda y.x^{m^n}y$임을 $n$에 대한 귀납법으로 보인다. $n = 1$이면 (3)이다. $n$에서 성립한다고 하고 $p = m^n$, $L = \lambda y.x^py$로 두면
  $$
  \begin{aligned}
  \overline{m}^{\,n+1}x &= \overline{m}(\overline{m}^{\,n}x) \\
  &\twoheadrightarrow_\beta \overline{m}L \to_\beta \lambda y.L^my
  \end{aligned}
  $$
  이다. 곱셈에서 $f$, $x$ 자리에 $x$, $y$를, $n$ 자리에 $p$를 쓴 계산에 의해 $L^my \twoheadrightarrow_\beta x^{m \cdot p}y$이고 $m \cdot p = m^{n+1}$이다. 그러므로 $\mathsf{exp}\,\overline{m}\,\overline{n} \twoheadrightarrow_\beta \lambda xy.x^{m^n}y = \overline{m^n}$이다.
- ($n = 0$) $\lambda x.\overline{m}^{\,0}x = \lambda x.x = \mathsf{I}$이다. $\mathsf{I} = \lambda v_0$의 본체는 변수이고 $\overline{n} = \lambda(\lambda(v_1^{\,n}v_0))$의 본체는 추상화이므로 $\mathsf{I} \ne \overline{n}$이다. 둘 다 베타 정규형이므로 처치–로서 정리의 (2)에 의해 베타 동치가 아니다. 또 $v_1v_0 = \operatorname{ren}_{\mathsf{s}}(v_0)v_0$이므로 $\lambda(v_1v_0) \to_\eta v_0$이고, $\to_\eta$는 추상화에 맞으므로 $\overline{1} = \lambda\lambda(v_1v_0) \to_\eta \lambda v_0 = \mathsf{I}$이다.
:::

## 예시와 반례

:::example[처음 세 숫자]
$$
\begin{gathered}
\overline{0} = \lambda fx.x = \lambda\lambda v_0, \\
\overline{1} = \lambda fx.fx = \lambda\lambda(v_1v_0), \\
\overline{2} = \lambda fx.f(fx) = \lambda\lambda(v_1(v_1v_0))
\end{gathered}
$$
이고 길이는 차례로 $3$, $5$, $7$입니다.
:::

:::example[숫자를 다른 항에 거듭 쓰기]
$\overline{3}\,\mathsf{suc}\,\overline{4} \twoheadrightarrow_\beta \mathsf{suc}^3\overline{4} \twoheadrightarrow_\beta \overline{7}$입니다. 앞의 것은 (3), 뒤의 것은 (4)의 첫 줄을 세 번 쓴 것입니다. "다음 수로 가기"를 할 일로 주면 덧셈이 됩니다.
:::

:::counterexample[지수가 0 인 거듭제곱의 항]
$2^0 = 1$이지만 $\mathsf{exp}\,\overline{2}\,\overline{0}$은 $\overline{1}$과 베타 동치가 아닙니다. (4)에 의해 이 항은 $\mathsf{I}$와 베타 동치인데 $\mathsf{I}$는 처치 숫자가 아니기 때문입니다. 지수가 $0$일 때도 숫자가 나오게 하려면 $\lambda ab.b(\mathsf{mul}\,a)\overline{1}$처럼 $\overline{1}$에서 시작해 곱하기를 거듭하면 됩니다. 이 항은 $n = 0$에서 $\overline{1}$로 갑니다.
:::

## 확인 질문

:::check[$\overline{n}\,\mathsf{I}\,X$는 어디로 가는가?]
$\overline{n}\,\mathsf{I}\,X \twoheadrightarrow_\beta \mathsf{I}^nX \twoheadrightarrow_\beta X$입니다. 첫째는 (3)이고, 둘째는 $\mathsf{I}Y \to_\beta Y$를 $n$번 쓴 것입니다. $n = 0$이면 둘째 단계는 아무 일도 하지 않습니다.
:::

:::check[$\lambda afx.af(fx)$도 다음 수를 주는가?]
그렇습니다. $\overline{n}$을 적용하면 $\lambda fx.\overline{n}f(fx)$이고, (3)에 의해 $\lambda fx.f^n(fx)$로 갑니다. $fx = f^1x$이므로 (1)에 의해 이것은 $\lambda fx.f^{n+1}x = \overline{n+1}$입니다.
:::
