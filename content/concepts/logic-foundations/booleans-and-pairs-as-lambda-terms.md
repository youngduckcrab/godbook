---
title: 참·거짓과 짝을 나타내는 람다 항
title_en: Booleans and Pairs as Lambda Terms
aliases: [람다 항으로 나타낸 참과 거짓, 람다 항의 짝, 숫자로 가르는 항, 앞의 수를 주는 람다 항, Church booleans, Church pairs, zero test, predecessor term]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 두 인수 가운데 하나를 고르는 항으로 참과 거짓을, 두 항을 품었다가 고르는 항에 넘겨주는 항으로 짝을 나타낸다. 숫자가 0 인지에 따라 두 항 가운데 하나로 가는 항과 앞의 수를 주는 항을 만들고, 머리 축약으로 몇 걸음에 가는지도 센다.
requires: [church-numerals, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, beta-reduction, beta-normal-form, church-rosser-theorem, head-reduction-of-lambda-terms, basic-primitive-recursive-functions, mathematical-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "3.1절 Booleans, p.19–20, Exercise 5, p.19; 3.2절 Natural numbers, p.21; 3.4절 Other data types: pairs, tuples, lists, trees, etc., p.25"
    checked: original
    note: "출처의 T, F 와 짝, 두 사영 π₁, π₂, 그리고 iszero = λnxy.n(λz.y)x(p.21)는 이 항목의 𝖳, 𝖥, 짝, 𝖿𝗌𝗍, 𝗌𝗇𝖽, 𝖹 와 같은 항이다. 출처는 iszero 를 참·거짓을 값으로 갖는 함수를 나타내는 항으로 소개하고, 앞의 수를 주는 항을 찾는 것은 연습문제 7 의 (d)이다. 0̄ 과 𝖥 가 같은 항이라는 주의는 p.20 에 있다. 예시 '참·거짓을 뒤집는 항' 은 출처의 연습문제 5 의 not 과 같은 물음이다."
  - ref: open-logic-project-text
    loc: "Truth Values and Relations 절, content/lambda-calculus/lambda-definability/truth-values.tex:12–54; Pairs and Predecessor 절, content/lambda-calculus/lambda-definability/pairs.tex:12–52; λ-definable Functions are Closed under Primitive Recursion 절, content/lambda-calculus/introduction/primitive-recursion.tex:47–67"
    checked: original
    note: "출처의 Pred 는 (앞의 수, 지금의 수)의 짝을 거듭 바꾸고 첫째 성분을 읽는다. 이 항목의 𝗉𝗋𝖾𝖽 는 두 성분의 순서를 바꾸어 (지금의 수, 앞의 수)로 하고 둘째 성분을 읽는다. 두 사영이 맞는지의 확인은 출처의 연습문제이다. 예시 '참·거짓을 뒤집는 항' 과 '잘린 뺄셈의 항' 의 항은 출처의 Not(truth-values.tex 의 52행), Sub(pairs.tex 의 51행)와 같다. 셋째로 적은 절의 D(x, y, z) = z(K(y))x 는 𝖹 와 같은 방법으로 숫자가 0 인지에 따라 두 항 가운데 하나를 고른다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 프로그램으로 축약과 유형 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수, [[lambda-term|람다 항]], 순수한 항은 람다 항 항목의 것이고, $\operatorname{ren}_{\mathsf{s}}$, $\operatorname{sub}_\sigma$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x.M$과 $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것, $\to_{\mathrm h}^n$은 [[head-reduction-of-lambda-terms|머리 축약]]의 것, 처치 숫자 $\overline{n}$과 $\mathsf{suc}$는 [[church-numerals|처치 숫자]]의 것이다. $\operatorname{pred}$는 $\operatorname{pred}(0) = 0$, $\operatorname{pred}(n+1) = n$인 [[basic-primitive-recursive-functions|앞 수 함수]]이다. $M$, $N$, $A$, $B$, $D$는 항이고 $n$은 수이다.

**참과 거짓.** $\mathsf{T} = \lambda\lambda v_1$, $\mathsf{F} = \lambda\lambda v_0$으로 둔다.

**짝.** 두 항 $M$, $N$의 **짝**(pair)을
$$
\begin{aligned}
&\langle\!\langle M, N \rangle\!\rangle \\
&\quad = \lambda\bigl(v_0 \operatorname{ren}_{\mathsf{s}}(M) \operatorname{ren}_{\mathsf{s}}(N)\bigr)
\end{aligned}
$$
으로 정한다. 길이 $2$인 기호열 $\langle M, N \rangle$과 다른 것이다.

**네 닫힌 항.** $p$, $a$, $b$, $z$, $u$를 차례로 변수 $v_0$, $v_1$, $v_2$, $v_3$, $v_4$라 하고 다음과 같이 둔다.
$$
\begin{gathered}
\mathsf{fst} = \lambda p.p\mathsf{T}, \quad \mathsf{snd} = \lambda p.p\mathsf{F}, \\
\mathsf{Z} = \lambda zab.z(\lambda u.b)a
\end{gathered}
$$
또 $\mathsf{step} = \lambda p.\langle\!\langle \mathsf{suc}(\mathsf{fst}\,p), \mathsf{fst}\,p \rangle\!\rangle$로 쓸 때
$$
\mathsf{pred} = \lambda a.\mathsf{snd}\bigl(a\,\mathsf{step}\,\langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle\bigr)
$$
으로 둔다.

다음이 성립한다. $\mathsf{T}$, $\mathsf{F}$, $\mathsf{fst}$, $\mathsf{snd}$, $\mathsf{Z}$, $\mathsf{pred}$는 닫힌 순수한 항이다.

1. (고르기) $\mathsf{T} = \mathsf{K} = \lambda xy.x$이고 $\mathsf{F} = \overline{0} = \lambda xy.y$이다($x$, $y$는 서로 다른 변수). $\mathsf{T}MN \to_{\mathrm h}^2 M$이고 $\mathsf{F}MN \to_{\mathrm h}^2 N$이다. $\mathsf{T}$와 $\mathsf{F}$는 베타 동치가 아니다.
2. (짝의 성질)
   - (i) 변수 $p$가 $\operatorname{FV}(M) \cup \operatorname{FV}(N)$에 들지 않으면 $\langle\!\langle M, N \rangle\!\rangle = \lambda p.pMN$이다. $\operatorname{FV}(\langle\!\langle M, N \rangle\!\rangle) = \operatorname{FV}(M) \cup \operatorname{FV}(N)$이고, 짝이 순수한 항인 것은 정확히 $M$과 $N$이 순수한 항일 때이다.
   - (ii) 모든 대입 $\sigma$에서
     $$
     \begin{aligned}
     &\operatorname{sub}_\sigma(\langle\!\langle M, N \rangle\!\rangle) \\
     &\quad = \langle\!\langle \operatorname{sub}_\sigma(M), \operatorname{sub}_\sigma(N) \rangle\!\rangle
     \end{aligned}
     $$
     이다.
   - (iii) $\langle\!\langle M, N \rangle\!\rangle =_\beta \langle\!\langle M', N' \rangle\!\rangle$인 것은 정확히 $M =_\beta M'$이고 $N =_\beta N'$일 때이다.
3. (성분 읽기) $\mathsf{fst}\,\langle\!\langle M, N \rangle\!\rangle \to_{\mathrm h}^4 M$이고 $\mathsf{snd}\,\langle\!\langle M, N \rangle\!\rangle \to_{\mathrm h}^4 N$이다.
4. (숫자로 가르기) 모든 항 $D$, $A$, $B$에서
   $$\mathsf{Z}DAB \to_{\mathrm h}^3 D\bigl(\lambda(\operatorname{ren}_{\mathsf{s}}(B))\bigr)A$$
   이고
   $$
   \begin{gathered}
   \mathsf{Z}\,\overline{0}\,AB \to_{\mathrm h}^5 A, \\
   \mathsf{Z}\,\overline{n+1}\,AB \to_{\mathrm h}^6 B
   \end{gathered}
   $$
   이다.
5. (앞의 수) $\mathsf{pred}\,\overline{n} \twoheadrightarrow_\beta \overline{\operatorname{pred}(n)}$이다. 곧 $\mathsf{pred}\,\overline{0} \twoheadrightarrow_\beta \overline{0}$이고 $\mathsf{pred}\,\overline{n+1} \twoheadrightarrow_\beta \overline{n}$이다.
:::

:::english
Numbers, variables, lambda terms and pure terms are as in "lambda term"; $\operatorname{ren}_{\mathsf{s}}$, $\operatorname{sub}_\sigma$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ is as in "free variables of a lambda term"; $\lambda x.M$ and $\mathsf{K}$ are as in "named abstraction". $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction", $\to_{\mathrm h}^n$ as in "head reduction", and the Church numeral $\overline{n}$ and $\mathsf{suc}$ as in "Church numerals". $\operatorname{pred}$ is the predecessor function with $\operatorname{pred}(0) = 0$ and $\operatorname{pred}(n+1) = n$. $M$, $N$, $A$, $B$, $D$ are terms and $n$ is a number.

**True and false.** Put $\mathsf{T} = \lambda\lambda v_1$ and $\mathsf{F} = \lambda\lambda v_0$.

**Pairs.** The **pair** of two terms $M$, $N$ is
$$
\begin{aligned}
&\langle\!\langle M, N \rangle\!\rangle \\
&\quad = \lambda\bigl(v_0 \operatorname{ren}_{\mathsf{s}}(M) \operatorname{ren}_{\mathsf{s}}(N)\bigr).
\end{aligned}
$$
It is different from the string $\langle M, N \rangle$ of length $2$.

**Four closed terms.** Let $p$, $a$, $b$, $z$, $u$ be the variables $v_0$, $v_1$, $v_2$, $v_3$, $v_4$ in this order, and put
$$
\begin{gathered}
\mathsf{fst} = \lambda p.p\mathsf{T}, \quad \mathsf{snd} = \lambda p.p\mathsf{F}, \\
\mathsf{Z} = \lambda zab.z(\lambda u.b)a.
\end{gathered}
$$
Writing $\mathsf{step} = \lambda p.\langle\!\langle \mathsf{suc}(\mathsf{fst}\,p), \mathsf{fst}\,p \rangle\!\rangle$, put
$$
\mathsf{pred} = \lambda a.\mathsf{snd}\bigl(a\,\mathsf{step}\,\langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle\bigr).
$$

The following hold. $\mathsf{T}$, $\mathsf{F}$, $\mathsf{fst}$, $\mathsf{snd}$, $\mathsf{Z}$, $\mathsf{pred}$ are closed pure terms.

1. (Choosing) $\mathsf{T} = \mathsf{K} = \lambda xy.x$ and $\mathsf{F} = \overline{0} = \lambda xy.y$, for any two different variables $x$, $y$. We have $\mathsf{T}MN \to_{\mathrm h}^2 M$ and $\mathsf{F}MN \to_{\mathrm h}^2 N$. $\mathsf{T}$ and $\mathsf{F}$ are not beta equivalent.
2. (Properties of pairs)
   - (i) If the variable $p$ is not in $\operatorname{FV}(M) \cup \operatorname{FV}(N)$, then $\langle\!\langle M, N \rangle\!\rangle = \lambda p.pMN$. We have $\operatorname{FV}(\langle\!\langle M, N \rangle\!\rangle) = \operatorname{FV}(M) \cup \operatorname{FV}(N)$, and the pair is a pure term exactly when $M$ and $N$ are pure terms.
   - (ii) For every substitution $\sigma$,
     $$
     \begin{aligned}
     &\operatorname{sub}_\sigma(\langle\!\langle M, N \rangle\!\rangle) \\
     &\quad = \langle\!\langle \operatorname{sub}_\sigma(M), \operatorname{sub}_\sigma(N) \rangle\!\rangle.
     \end{aligned}
     $$
   - (iii) $\langle\!\langle M, N \rangle\!\rangle =_\beta \langle\!\langle M', N' \rangle\!\rangle$ exactly when $M =_\beta M'$ and $N =_\beta N'$.
3. (Reading components) $\mathsf{fst}\,\langle\!\langle M, N \rangle\!\rangle \to_{\mathrm h}^4 M$ and $\mathsf{snd}\,\langle\!\langle M, N \rangle\!\rangle \to_{\mathrm h}^4 N$.
4. (Testing a numeral) For all terms $D$, $A$, $B$,
   $$\mathsf{Z}DAB \to_{\mathrm h}^3 D\bigl(\lambda(\operatorname{ren}_{\mathsf{s}}(B))\bigr)A,$$
   and
   $$
   \begin{gathered}
   \mathsf{Z}\,\overline{0}\,AB \to_{\mathrm h}^5 A, \\
   \mathsf{Z}\,\overline{n+1}\,AB \to_{\mathrm h}^6 B.
   \end{gathered}
   $$
5. (Predecessor) $\mathsf{pred}\,\overline{n} \twoheadrightarrow_\beta \overline{\operatorname{pred}(n)}$. That is, $\mathsf{pred}\,\overline{0} \twoheadrightarrow_\beta \overline{0}$ and $\mathsf{pred}\,\overline{n+1} \twoheadrightarrow_\beta \overline{n}$.
:::

## 직관

참과 거짓을 쓰는 곳은 결국 "이면 이것, 아니면 저것"입니다. 그래서 참을 "둘을 받으면 앞의 것을 고르는 항", 거짓을 "뒤의 것을 고르는 항"으로 둡니다. 그러면 조건에 따라 가르는 일은 참·거짓을 두 항에 적용하는 것으로 끝납니다.

짝은 두 물건을 넣은 봉투와 같습니다. 봉투 $\langle\!\langle M, N \rangle\!\rangle = \lambda p.pMN$은 스스로 꺼내지 않고, 꺼내는 사람 $p$가 오면 안의 둘을 건넵니다. 꺼내는 사람이 $\mathsf{T}$이면 앞의 것이, $\mathsf{F}$이면 뒤의 것이 나옵니다. $\mathsf{fst}$와 $\mathsf{snd}$는 봉투에 이 두 사람을 보내는 항입니다.

$\mathsf{Z}$는 처치 숫자가 "거듭하기"라는 것을 이용합니다. 시작점을 $A$로 두고 할 일을 "무엇을 받든 $B$를 내놓기"로 주면, $0$번 했을 때에는 $A$가 남고 한 번이라도 하면 $B$가 됩니다.

앞의 수는 덧셈보다 까다롭습니다. 거듭하기는 앞으로만 가기 때문입니다. 요령은 지금의 수와 바로 앞의 수를 짝으로 들고 가는 것입니다. $\langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle$에서 시작해 "앞자리를 하나 올리고, 올리기 전의 앞자리를 뒷자리에 적는" 일 $\mathsf{step}$를 $n$번 하면 뒷자리에 $n$의 앞 수가 남습니다. $n = 0$이면 한 번도 하지 않으므로 처음에 적어 둔 $\overline{0}$이 나옵니다.

## 왜 성립하는가

:::remark[(1)–(5)의 증명]
머리 축약의 진술을 "머리의 (5)", [[composition-of-substitutions|대입의 합성 법칙]]의 진술을 "합성의 (3)"처럼 인용한다. 자유 변수는 이름 있는 추상화의 (2)로, 순수한 항인 것은 그 (7)로 읽으면 여섯 항은 닫힌 순수한 항이다.

**(1)** $\mathsf{K} = \lambda\lambda v_1 = \lambda xy.x$는 이름 있는 추상화의 (8)이고, $\overline{0} = \lambda\lambda v_0 = \lambda xy.y$는 처치 숫자의 (2)에서 $n = 0$인 경우이다. 두 축약은 머리의 (5)이다. $\mathsf{T} =_\beta \mathsf{F}$이면 $v_0 =_\beta \mathsf{T}v_0v_1 =_\beta \mathsf{F}v_0v_1 =_\beta v_1$이 되어 [[church-rosser-theorem|처치–로서 정리]]의 (3)에 어긋난다.

**(2)** (i) $p = v_n$이라 하자. 이름 있는 추상화의 $\xi_n$은 $\operatorname{FV}(M) \cup \operatorname{FV}(N)$에서 $\mathsf{s}$와 같은 값을 가지고 $\xi_n(n) = 0$이므로, 자유 변수 항목의 (2)에 의해 $\lambda p.pMN = \lambda(v_0\operatorname{ren}_{\mathsf{s}}(M)\operatorname{ren}_{\mathsf{s}}(N))$이다. 자유 변수 항목의 (1)에 의해 이런 $p$가 있다. 그 $p$로 쓰면 자유 변수는 이름 있는 추상화의 (2)에서, 순수한 항의 조건은 그 (7)과 람다 항의 (6)에서 나온다.

(ii) 합성의 (3)에 의해 $\operatorname{sub}_{\sigma{\uparrow}}(\operatorname{ren}_{\mathsf{s}}(M)) = \operatorname{sub}_{\sigma{\uparrow} \circ \mathsf{s}}(M)$이고, $\sigma{\uparrow} \circ \mathsf{s} = \operatorname{ren}_{\mathsf{s}} \circ \sigma$이므로 합성의 (4)에 의해 이것은 $\operatorname{ren}_{\mathsf{s}}(\operatorname{sub}_\sigma(M))$이다. $N$도 같다. $\sigma{\uparrow}(0) = v_0$이므로 $\operatorname{sub}_\sigma$를 짝의 정의에 쓰면 주어진 등식이다.

(iii) $M =_\beta M'$이면 베타 축약의 (4)의 (iv)에 의해 $\operatorname{ren}_{\mathsf{s}}(M) =_\beta \operatorname{ren}_{\mathsf{s}}(M')$이다(합성의 (1)에 의해 $\operatorname{ren}_{\mathsf{s}}$는 대입이다). 거꾸로 $\operatorname{ren}_{\mathsf{s}}(M) =_\beta \operatorname{ren}_{\mathsf{s}}(M')$이면 $0$번 변수에 $v_0$을 넣어 합성의 (7)에 의해 $M =_\beta M'$이다. 그러므로 처치–로서 정리의 (4)와, 머리가 $v_0$이고 인수가 둘인 항에 대한 그 (5)에서 나온다.

**(3)** $P = \langle\!\langle M, N \rangle\!\rangle$로 두자. $\mathsf{T}$는 닫힌 항이므로 $\mathsf{fst}\,P \to_{\mathrm h} P\mathsf{T}$이다. 합성의 (7)에 의해 $\operatorname{ren}_{\mathsf{s}}(M)[\mathsf{T}] = M$, $\operatorname{ren}_{\mathsf{s}}(N)[\mathsf{T}] = N$이므로 $P\mathsf{T} \to_{\mathrm h} \mathsf{T}MN$이고, (1)에 의해 $\mathsf{T}MN \to_{\mathrm h}^2 M$이다. 합하면 네 걸음이다. $\mathsf{snd}$는 $\mathsf{T}$를 $\mathsf{F}$로 바꾸면 $\mathsf{F}MN \to_{\mathrm h}^2 N$이 된다.

**(4)** $u$는 $b$와 다른 변수이므로 $\lambda u.b = \lambda(\operatorname{ren}_{\mathsf{s}}(b))$이다. $z$, $a$, $b$에서 값이 $D$, $A$, $B$인 대입 $\sigma$를 하면 (ii)의 증명에서 본 등식에 의해 $\operatorname{sub}_\sigma(\lambda(\operatorname{ren}_{\mathsf{s}}(b))) = \lambda(\operatorname{ren}_{\mathsf{s}}(B))$이다. 그러므로 첫 줄은 머리의 (5)이다. $P = \lambda(\operatorname{ren}_{\mathsf{s}}(B))$로 두면 처치 숫자의 (3)에 의해 $\overline{n}PA \to_{\mathrm h}^2 P^nA$이다. $n = 0$이면 $P^0A = A$이고 모두 다섯 걸음이다. $n + 1$이면 $P^{n+1}A = P(P^nA) \to_{\mathrm h} \operatorname{ren}_{\mathsf{s}}(B)[P^nA] = B$이고 모두 여섯 걸음이다.

**(5)** $P_0 = \langle\!\langle \overline{0}, \overline{0} \rangle\!\rangle$라 하자. $\mathsf{step}$와 $P_0$은 닫힌 항이다. (2)의 (ii)에 의해 $\mathsf{step}\,P \to_\beta \langle\!\langle \mathsf{suc}(\mathsf{fst}\,P), \mathsf{fst}\,P \rangle\!\rangle$이다. $\mathsf{step}^nP_0 =_\beta \langle\!\langle \overline{n}, \overline{\operatorname{pred}(n)} \rangle\!\rangle$임을 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 두 항이 같다. $n$에서 성립하면 (3), (2)의 (iii), 처치 숫자의 (4)에 의해
$$
\begin{aligned}
\mathsf{step}^{n+1}P_0 &=_\beta \mathsf{step}\,\langle\!\langle \overline{n}, \overline{\operatorname{pred}(n)} \rangle\!\rangle \\
&=_\beta \langle\!\langle \mathsf{suc}\,\overline{n}, \overline{n} \rangle\!\rangle \\
&=_\beta \langle\!\langle \overline{n+1}, \overline{n} \rangle\!\rangle
\end{aligned}
$$
이고 $n = \operatorname{pred}(n+1)$이다. 따라서 처치 숫자의 (3)에 의해
$$
\begin{aligned}
\mathsf{pred}\,\overline{n} &=_\beta \mathsf{snd}(\overline{n}\,\mathsf{step}\,P_0) \\
&=_\beta \mathsf{snd}(\mathsf{step}^nP_0) =_\beta \overline{\operatorname{pred}(n)}
\end{aligned}
$$
이다. 오른쪽은 처치 숫자의 (2)에 의해 베타 정규형이므로 처치–로서 정리의 (2)에 의해 $=_\beta$를 $\twoheadrightarrow_\beta$로 바꿀 수 있다.
:::

## 예시와 반례

:::example[참·거짓을 뒤집는 항]
$\lambda x.x\,\mathsf{F}\,\mathsf{T}$를 $\mathsf{T}$에 적용하면 $\mathsf{T}\,\mathsf{F}\,\mathsf{T} \twoheadrightarrow_\beta \mathsf{F}$이고, $\mathsf{F}$에 적용하면 $\mathsf{F}\,\mathsf{F}\,\mathsf{T} \twoheadrightarrow_\beta \mathsf{T}$입니다.
:::

:::example[잘린 뺄셈의 항]
$\lambda xy.y\,\mathsf{pred}\,x$에 $\overline{m}$, $\overline{n}$을 적용하면 $\mathsf{pred}^n\overline{m}$으로 갑니다. 앞의 수로 $n$번 가는 것이므로 $\overline{5}$와 $\overline{2}$에서는 $\overline{3}$이, $\overline{2}$와 $\overline{5}$에서는 $\overline{0}$이 나옵니다. $0$의 앞 수를 $0$으로 정했기 때문에 $0$ 아래로 내려가지 않습니다.
:::

:::counterexample[참·거짓이 아닌 항으로 고르기]
$\mathsf{T}$와 $\mathsf{F}$는 고르는 항이지만 아무 항이나 고르는 일을 하지는 않습니다. $\mathsf{I}v_0v_1 \to_\beta v_0v_1$은 $v_0$도 $v_1$도 아닌 베타 정규형입니다. 또 $\mathsf{F} = \overline{0}$이므로, 같은 항을 거짓으로 읽을지 수 $0$으로 읽을지는 쓰는 쪽이 정해야 합니다.
:::

## 확인 질문

:::check[$\mathsf{Z}\,\overline{3}\,\boldsymbol{\Omega}\,\overline{7}$은 정규형을 갖는가?]
갖습니다. $\boldsymbol{\Omega}$는 [[beta-normal-form|베타 정규형]]의 (5)에 의해 정규형이 없지만, (4)에 의해 이 항은 머리 축약 여섯 걸음 뒤에 $\overline{7}$이 됩니다. 고르지 않은 쪽은 줄이지 않은 채 버려집니다.
:::

:::check[두 성분을 맞바꾸는 닫힌 항을 만들면?]
$\lambda p.\langle\!\langle \mathsf{snd}\,p, \mathsf{fst}\,p \rangle\!\rangle$입니다. $\langle\!\langle M, N \rangle\!\rangle$에 적용하면 (2)의 (ii)에 의해 $\langle\!\langle \mathsf{snd}\,P, \mathsf{fst}\,P \rangle\!\rangle$($P = \langle\!\langle M, N \rangle\!\rangle$)이 되고, (3)과 (2)의 (iii)에 의해 $\langle\!\langle N, M \rangle\!\rangle$과 베타 동치입니다.
:::
