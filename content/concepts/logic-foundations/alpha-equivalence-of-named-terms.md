---
title: 이름 있는 항과 알파 동치
title_en: Named Terms and Alpha Equivalence
aliases: [알파 동치, α-동치, 이름 있는 항, 묶인 변수의 이름만 다른 항, 알파 변환, alpha equivalence, alpha conversion, named lambda term]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 책에서 쓰는 대로 묶는 변수의 이름을 기호열에 적은 이름 있는 항을 정하고, 묶인 변수의 이름을 쓰이지 않은 이름으로 바꾸는 것으로 만들어지는 알파 동치를 정한다. 이름 있는 항을 드브라윈 지표의 람다 항으로 읽는 함수에서 두 항의 값이 같은 것이 정확히 두 항이 알파 동치일 때이고, 모든 람다 항이 값으로 나온다. 그래서 두 방식은 같은 대상을 준다.
requires: [substitution-lemma-for-lambda-terms, named-abstraction, free-variables-of-a-lambda-term, lambda-term, string-of-symbols, closure-under-operations, recursion-on-uniquely-readable-closure, strong-induction, equivalence-relation, equivalence-class, injective-surjective-bijective]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "2.1절 이름 있는 항의 정의, p.12; 2.2절 이름 바꾸기 M{y/x} 와 α-equivalence 의 정의, Table 1, p.14–15; 2.4절 약속, p.17"
    checked: original
    note: "출처의 M{y/x} 는 x 가 자유롭게 나오든 묶여 나오든 묶는 자리이든 모두 y 로 바꾼다. 이 항목의 P{m/n} 은 자유롭게 나오는 것만 바꾼다. 알파 동치를 가장 작은 합동관계로 정하는 것과, 새 이름이 항에 나오지 않는다는 조건은 출처와 같다. 출처는 알파 동치인 항을 같은 것으로 보기로 약속하고, 드브라윈 항과의 대응은 다루지 않는다."
  - ref: open-logic-project-text
    loc: "α-Conversion 절, content/lambda-calculus/syntax/alpha.tex:18–197; The De Bruijn Index 절, content/lambda-calculus/syntax/de-bruijn.tex:40–80"
    checked: original
    note: "출처는 묶는 변수 하나를 바꾸는 한 단계의 되풀이로 알파 동치를 정하고, 그것이 동치관계임을 증명한다. 드브라윈 항으로 옮기는 함수와 거꾸로 옮기는 함수를 정한 뒤, 한 단계로 이어진 두 항이 같은 드브라윈 항으로 옮겨진다는 것을 증명 없이 적는다. 이것은 (4)의 한 방향이다. 예시 '두 이름을 맞바꾸기' 의 두 항은 출처의 연습문제(103–110행)의 첫 쌍이고, 반례 '자유 변수의 이름은 바꿀 수 없다' 는 출처의 λx.fx 와 λx.gx (97–100행)와 같은 발상이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/LambdaCalculus/Named/Untyped/Basic.lean:56, fv; 82, rename; 111, AlphaEquiv; 127, Subst"
    checked: original
    note: "출처의 AlphaEquiv 는 두 추상화의 묶는 변수를 어느 쪽에도 나오지 않는 같은 새 변수로 바꾼 것끼리 동치이면 동치라는 규칙을 쓴다. (4)의 증명에서 새 변수를 잡는 방법이 이 규칙과 비슷하다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수 $\mathsf{c}_n$, 알파벳 $\Sigma$, 기호 $@$, 람다 항과 그 집합 $\Lambda$는 [[lambda-term|람다 항]]의 것이고, 길이 $|\cdot|$와 "나온다"는 [[string-of-symbols|기호열]]의 것이다. $\lambda x.M$과 $M[N/x]$는 [[named-abstraction|이름 있는 추상화]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이다. $m$, $n$, $k$는 수이다.

**이름 있는 항.** 수 $n$마다 기호 $\lambda_n = (9, n) \in \Sigma$를 둔다. 변수와 상수 전체의 집합의, $\Sigma^*$ 위의 연산 $@PQ$와 모든 수 $n$의 $\lambda_n P$에 대한 [[closure-under-operations|닫힘]]을 $\Lambda^{\mathrm{nm}}$으로 쓰고 그 원소를 **이름 있는 항**(named term)이라 한다. 기호열 $\lambda_n P$는 책에서 $x = v_n$으로 $(\lambda x.P)$라 적는 것이다. $@PQ$는 $PQ$로 줄여 쓴다.

다음 (1)에 의해 이름 있는 항 위의 함수를 항의 꼴마다 정할 수 있다.

**이름 바꾸기.** 이름 있는 항 $P$에서 자유롭게 나오는 $v_n$을 $v_m$으로 바꾼 $P\{m/n\}$을 다음으로 정한다.
$$
\begin{gathered}
v_n\{m/n\} = v_m, \\
v_k\{m/n\} = v_k \ (k \ne n), \\
\mathsf{c}_k\{m/n\} = \mathsf{c}_k, \\
(PQ)\{m/n\} = P\{m/n\}\, Q\{m/n\}, \\
(\lambda_n P)\{m/n\} = \lambda_n P, \\
(\lambda_k P)\{m/n\} = \lambda_k(P\{m/n\}) \\
(k \ne n)
\end{gathered}
$$

**알파 동치.** 기호 $(7, m)$과 $(9, m)$이 어느 것도 $P$에 나오지 않을 때 "$m$이 $P$에 쓰이지 않는다"고 한다. $\Lambda^{\mathrm{nm}}$ 위의 [[equivalence-relation|동치관계]] $\equiv$ 가운데 다음 두 조건을 만족하는 것 모두의 교집합을 **알파 동치**(alpha equivalence)라 하고 $\equiv_\alpha$로 쓴다.
- (가) $P \equiv P'$이고 $Q \equiv Q'$이면 $PQ \equiv P'Q'$이고, $P \equiv P'$이면 모든 $k$에서 $\lambda_k P \equiv \lambda_k P'$이다.
- (나) $m$이 $P$에 쓰이지 않으면 $\lambda_n P \equiv \lambda_m(P\{m/n\})$이다.

**읽기.** 함수 $\llbracket \cdot \rrbracket : \Lambda^{\mathrm{nm}} \to \Lambda$를 다음으로 정한다.
$$
\begin{gathered}
\llbracket v_n \rrbracket = v_n, \quad \llbracket \mathsf{c}_n \rrbracket = \mathsf{c}_n, \\
\llbracket PQ \rrbracket = \llbracket P \rrbracket\, \llbracket Q \rrbracket, \quad \llbracket \lambda_n P \rrbracket = \lambda v_n.\llbracket P \rrbracket
\end{gathered}
$$

다음이 성립한다. $P$, $Q$는 이름 있는 항이다.

1. (유일한 읽기) $\Lambda^{\mathrm{nm}}$은 원자 항과 위의 연산들에 대해 [[recursion-on-uniquely-readable-closure|유일하게 읽힌다]].
2. $|\llbracket P \rrbracket| = |P|$이다. $m$이 $P$에 쓰이지 않으면 $|P\{m/n\}| = |P|$이고
   $$\llbracket P\{m/n\} \rrbracket = \llbracket P \rrbracket[v_m/v_n]$$
   이다.
3. $m$이 $P$에 쓰이지 않으면 $m \notin \operatorname{FV}(\llbracket P \rrbracket)$이다.
4. $P \equiv_\alpha Q$인 것은 정확히 $\llbracket P \rrbracket = \llbracket Q \rrbracket$일 때이다.
5. 모든 람다 항 $M$에 대하여 $\llbracket P \rrbracket = M$인 이름 있는 항 $P$가 있다. 따라서 $\equiv_\alpha$에 대한 $P$의 [[equivalence-class|동치류]]에 $\llbracket P \rrbracket$를 대응시키는 것은 동치류 전체의 집합에서 $\Lambda$로의 [[injective-surjective-bijective|전단사]]이다.
:::

:::english
Numbers, variables $v_n$, constants $\mathsf{c}_n$, the alphabet $\Sigma$, the symbol $@$, lambda terms and their set $\Lambda$ are as in "lambda term"; the length $|\cdot|$ and "occurs" are as in "string of symbols". $\lambda x.M$ and $M[N/x]$ are as in "named abstraction", and $\operatorname{FV}$ is as in "free variables of a lambda term". $m$, $n$, $k$ are numbers.

**Named terms.** For each number $n$ take the symbol $\lambda_n = (9, n) \in \Sigma$. The closure of the set of all variables and constants under the operations $@PQ$ and $\lambda_n P$, for all numbers $n$, on $\Sigma^*$ is written $\Lambda^{\mathrm{nm}}$, and its elements are called **named terms**. The string $\lambda_n P$ is what books write as $(\lambda x.P)$ with $x = v_n$. $@PQ$ is abbreviated to $PQ$.

By (1) below, functions on named terms can be defined form by form.

**Renaming.** For a named term $P$, define $P\{m/n\}$, in which $v_n$ is replaced by $v_m$ where it occurs free, by
$$
\begin{gathered}
v_n\{m/n\} = v_m, \\
v_k\{m/n\} = v_k \ (k \ne n), \\
\mathsf{c}_k\{m/n\} = \mathsf{c}_k, \\
(PQ)\{m/n\} = P\{m/n\}\, Q\{m/n\}, \\
(\lambda_n P)\{m/n\} = \lambda_n P, \\
(\lambda_k P)\{m/n\} = \lambda_k(P\{m/n\}) \\
(k \ne n).
\end{gathered}
$$

**Alpha equivalence.** We say that $m$ is not used in $P$ if neither of the symbols $(7, m)$ and $(9, m)$ occurs in $P$. The intersection of all equivalence relations $\equiv$ on $\Lambda^{\mathrm{nm}}$ satisfying the following two conditions is called **alpha equivalence** and written $\equiv_\alpha$.
- (a) If $P \equiv P'$ and $Q \equiv Q'$, then $PQ \equiv P'Q'$; if $P \equiv P'$, then $\lambda_k P \equiv \lambda_k P'$ for all $k$.
- (b) If $m$ is not used in $P$, then $\lambda_n P \equiv \lambda_m(P\{m/n\})$.

**Reading.** Define a function $\llbracket \cdot \rrbracket : \Lambda^{\mathrm{nm}} \to \Lambda$ by
$$
\begin{gathered}
\llbracket v_n \rrbracket = v_n, \quad \llbracket \mathsf{c}_n \rrbracket = \mathsf{c}_n, \\
\llbracket PQ \rrbracket = \llbracket P \rrbracket\, \llbracket Q \rrbracket, \quad \llbracket \lambda_n P \rrbracket = \lambda v_n.\llbracket P \rrbracket .
\end{gathered}
$$

The following hold, where $P$, $Q$ are named terms.

1. (Unique readability) $\Lambda^{\mathrm{nm}}$ is uniquely readable with respect to the atomic terms and the operations above.
2. $|\llbracket P \rrbracket| = |P|$. If $m$ is not used in $P$, then $|P\{m/n\}| = |P|$ and
   $$\llbracket P\{m/n\} \rrbracket = \llbracket P \rrbracket[v_m/v_n].$$
3. If $m$ is not used in $P$, then $m \notin \operatorname{FV}(\llbracket P \rrbracket)$.
4. $P \equiv_\alpha Q$ exactly when $\llbracket P \rrbracket = \llbracket Q \rrbracket$.
5. For every lambda term $M$ there is a named term $P$ with $\llbracket P \rrbracket = M$. Hence sending the equivalence class of $P$ under $\equiv_\alpha$ to $\llbracket P \rrbracket$ is a bijection from the set of all equivalence classes to $\Lambda$.
:::

## 직관

책에서는 $\lambda x.x$와 $\lambda y.y$를 서로 다른 기호열로 적고, 묶인 변수의 이름만 다른 항은 같은 것으로 본다고 약속합니다. 이 약속을 정확히 하려면 "이름만 다르다"가 무엇인지 정하고, 동치인 항을 한 덩어리로 묶은 것을 항이라 불러야 합니다. 그 뒤의 정의마다 덩어리 안의 어느 항을 골라도 결과가 같은지도 확인해야 합니다.

드브라윈 지표는 덩어리마다 대표를 하나씩 정해 줍니다. 이름을 지우고 "몇 겹 바깥의 $\lambda$인가"만 남기면 이름만 다른 항들은 같은 기호열이 됩니다. 이 정리는 거꾸로도 맞는다는 것을 말합니다. 지운 뒤에 같아지는 것은 이름만 다른 항뿐이고, 모든 드브라윈 항은 어떤 이름 있는 항을 지운 것입니다. 그래서 이 강의의 람다 항에 대해 증명한 것은 책의 "알파 동치까지 같다고 본 항"에 대한 것으로 읽어도 됩니다.

(나)에서 새 이름 $m$이 $P$에 쓰이지 않아야 한다는 조건은 이름을 바꾸다가 다른 변수와 뒤섞이는 일을 막습니다.

## 증명

:::idea
(4)에서 어려운 쪽은 지운 결과가 같으면 알파 동치라는 것입니다. 길이에 대한 귀납법을 씁니다. 두 추상화를 견줄 때는 어느 쪽에도 쓰이지 않은 이름 $k$로 두 항의 묶는 변수를 함께 바꿉니다. 그러면 묶는 이름이 같아져서 본체끼리 견줄 수 있습니다.
:::

:::hint
(1)은 $\lambda_n$을 두 글자 $\lambda @$와 $v_n$으로 바꾸어 쓰는 함수로 람다 항의 유일한 읽기에 옮겨 보세요.
:::

:::hint
(4)의 쉬운 쪽은 "$\llbracket P \rrbracket = \llbracket Q \rrbracket$"라는 관계가 동치관계이고 (가)와 (나)를 만족한다는 것입니다. (나)는 대입 보조정리의 묶인 변수의 이름 바꾸기입니다.
:::

:::proof
[[substitution-lemma-for-lambda-terms|람다 항의 대입 보조정리]]의 진술을 "대입 보조정리의 (4)"처럼 인용한다. 원자 항은 변수와 상수이다.

**(1)** 기호열의 (7)로 함수 $f : \Sigma^* \to \Sigma^*$를
$$
\begin{gathered}
f(\varepsilon) = \varepsilon, \\
f(s \frown \langle a \rangle) = f(s) \frown f_0(a), \\
f_0((9, n)) = \langle \lambda, @, (7, n) \rangle
\end{gathered}
$$
로 정하고, $(9, n)$ 꼴이 아닌 $a \in \Sigma$에서 $f_0(a) = \langle a \rangle$로 둔다. $t$의 길이에 대한 귀납법으로 $f(s \frown t) = f(s) \frown f(t)$이고, $f_0(a)$의 길이가 $1$ 이상이므로 $|f(s)| \ge |s|$이다. $f$는 원자 항을 바꾸지 않고
$$
\begin{gathered}
f(@PQ) = @f(P)f(Q), \\
f(\lambda_n P) = \lambda @ v_n f(P)
\end{gathered}
$$
이다. 람다 항에서 뒤의 것은 $\lambda(v_n f(P))$이므로, 닫힘에 대한 귀납법(닫힘의 (4))에 의해 $P \in \Lambda^{\mathrm{nm}}$이면 $f(P) \in \Lambda$이다.

이름 있는 항의 첫째 기호는 변수이면 $(7, n)$, 상수이면 $(8, n)$, $@PQ$이면 $@$, $\lambda_n P$이면 $(9, n)$이다. 따라서 네 꼴과 $\lambda_n$의 $n$은 하나로 정해지고 연산의 값은 원자 항이 아니다. $\lambda_n P = \lambda_n P'$이면 소거에 의해 $P = P'$이다. $@PQ = @P'Q'$이라 하자. $f$를 하면 $@f(P)f(Q) = @f(P')f(Q')$이고, 람다 항의 (2)에 의해 $f(P) = f(P')$이다. 한편 $P \frown Q = P' \frown Q'$이므로 기호열의 (5)(iii)에 의해 $P$와 $P'$ 가운데 하나가 다른 것의 앞부분이다. $P' = P \frown u$이면 $f(P') = f(P) \frown f(u)$이고 $f(P) = f(P')$이므로 $|f(u)| = 0$, 따라서 $|u| = 0$이고 $P = P'$이다. $P = P' \frown u$일 때도 같다. 소거에 의해 $Q = Q'$이다.

그래서 유일하게 읽히는 닫힘 위의 재귀 정리로 $P\{m/n\}$과 $\llbracket P \rrbracket$가 정해진다.

**쓰이지 않는 수.** 이름 있는 항 $P$마다, $P$에 쓰이는 수가 모두 $b$보다 작은 수 $b$가 있다. $v_n$에는 $n + 1$, $\mathsf{c}_n$에는 $0$, $PQ$에는 두 $b$ 가운데 작지 않은 것, $\lambda_n P$에는 $P$의 $b$와 $n + 1$ 가운데 작지 않은 것을 쓰면 된다. 따라서 유한 개의 이름 있는 항이 주어지면 그 어디에도 쓰이지 않는 가장 작은 수가 있다(람다 항의 자유 변수의 (1)).

**(2)** 이름 있는 추상화의 (7)에 의해 $|\lambda v_n.M| = 1 + |M|$이므로 닫힘에 대한 귀납법으로 $|\llbracket P \rrbracket| = |P|$이다. $|P\{m/n\}| = |P|$도 정의에서 귀납법으로 나온다.

마지막 등식도 $P$에 대한 귀납법으로 보인다. 원자 항과 적용의 경우는 대입 보조정리의 (1)이다. $P = \lambda_n R$이면 왼쪽은 $\lambda v_n.\llbracket R \rrbracket$이고, 오른쪽도 대입 보조정리의 (3)에 의해 $(\lambda v_n.\llbracket R \rrbracket)[v_m/v_n] = \lambda v_n.\llbracket R \rrbracket$이다. $P = \lambda_k R$, $k \ne n$이라 하자. $m$이 $P$에 쓰이지 않으므로 $m \ne k$이고 $m$은 $R$에도 쓰이지 않는다. 귀납 가정과, $v_k \notin \operatorname{FV}(v_m)$이므로 쓸 수 있는 대입 보조정리의 (2)에 의해
$$
\begin{aligned}
\llbracket P\{m/n\} \rrbracket &= \lambda v_k.\bigl(\llbracket R \rrbracket[v_m/v_n]\bigr) \\
&= (\lambda v_k.\llbracket R \rrbracket)[v_m/v_n] \\
&= \llbracket P \rrbracket[v_m/v_n]
\end{aligned}
$$
이다.

**(3)** $\operatorname{FV}(\llbracket P \rrbracket)$의 모든 원소가 $P$에 쓰인다는 것을 $P$에 대한 귀납법으로 보인다. $\operatorname{FV}(v_n) = \{n\}$이고 $(7, n)$은 $v_n$에 나온다. 상수는 자유 변수가 없다. 적용은 귀납 가정에서 나온다. $\operatorname{FV}(\lambda v_n.\llbracket R \rrbracket) \subseteq \operatorname{FV}(\llbracket R \rrbracket)$이므로(이름 있는 추상화의 (2)) $\lambda_n R$의 경우도 귀납 가정에서 나온다.

**(4)** 동치관계들의 교집합은 동치관계이고, 교집합에 들어가는 관계마다 (가)와 (나)가 성립하므로 $\equiv_\alpha$도 (가)와 (나)를 만족한다. 그런 관계는 적어도 하나 있다. 모든 쌍으로 된 관계가 그렇다.

*$P \equiv_\alpha Q$이면 $\llbracket P \rrbracket = \llbracket Q \rrbracket$이다.* 값 $\llbracket P \rrbracket$가 같다는 관계는 동치관계이고, $\llbracket \cdot \rrbracket$의 정의에 의해 (가)를 만족한다. $m$이 $P$에 쓰이지 않으면 (3)에 의해 $v_m \notin \operatorname{FV}(\llbracket P \rrbracket)$이므로 (2)와 대입 보조정리의 (4)에 의해
$$
\begin{aligned}
\llbracket \lambda_n P \rrbracket &= \lambda v_n.\llbracket P \rrbracket \\
&= \lambda v_m.\bigl(\llbracket P \rrbracket[v_m/v_n]\bigr) \\
&= \lambda v_m.\llbracket P\{m/n\} \rrbracket \\
&= \llbracket \lambda_m(P\{m/n\}) \rrbracket
\end{aligned}
$$
이다. 곧 (나)도 만족하므로 $\equiv_\alpha$는 이 관계에 포함된다.

*$\llbracket P \rrbracket = \llbracket Q \rrbracket$이면 $P \equiv_\alpha Q$이다.* $|P|$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. $\llbracket \cdot \rrbracket$는 변수, 상수, 적용, 추상화를 각각 같은 꼴의 람다 항으로 보내므로 람다 항의 (2)에 의해 $P$와 $Q$는 같은 꼴이다.
- 원자 항이면 $P = \llbracket P \rrbracket = \llbracket Q \rrbracket = Q$이다.
- $P = P_1P_2$, $Q = Q_1Q_2$이면 람다 항의 (2)에 의해 $\llbracket P_i \rrbracket = \llbracket Q_i \rrbracket$이다. 귀납 가정에 의해 $P_i \equiv_\alpha Q_i$이고 (가)에 의해 $P \equiv_\alpha Q$이다.
- $P = \lambda_n R$, $Q = \lambda_m S$라 하자. $R$과 $S$ 어디에도 쓰이지 않는 가장 작은 수를 $k$라 하면 (나)에 의해
  $$
  \begin{gathered}
  P \equiv_\alpha \lambda_k(R\{k/n\}), \\
  Q \equiv_\alpha \lambda_k(S\{k/m\})
  \end{gathered}
  $$
  이다. 앞에서 보인 쪽에 의해 $\lambda v_k.\llbracket R\{k/n\} \rrbracket = \llbracket P \rrbracket = \llbracket Q \rrbracket = \lambda v_k.\llbracket S\{k/m\} \rrbracket$이고, 이름 있는 추상화의 (3)에 의해 $\llbracket R\{k/n\} \rrbracket = \llbracket S\{k/m\} \rrbracket$이다. (2)에 의해 $|R\{k/n\}| = |R| < |P|$이므로 귀납 가정에 의해 $R\{k/n\} \equiv_\alpha S\{k/m\}$이다. (가)에 의해 $P \equiv_\alpha Q$이다.

**(5)** 값으로 나오는 람다 항 전체의 집합 $T$는 변수와 상수를 원소로 갖고 적용에 대해 닫혀 있다. $M = \llbracket P \rrbracket$이면 $\lambda v_n.M = \llbracket \lambda_n P \rrbracket$이므로 이름 있는 추상화의 (6)에서 $E = \emptyset$으로 두어 $T = \Lambda$이다. (4)에 의해 동치류에 $\llbracket P \rrbracket$를 대응시키는 것은 대표 $P$를 고르는 방법과 관계없이 정해지고 단사이며, 방금 보인 것에 의해 전사이다.
:::

## 예시와 반례

:::example[두 이름을 맞바꾸기]
$P = \lambda_0(\lambda_1 v_0)$과 $Q = \lambda_1(\lambda_0 v_1)$은 책의 표기로 $\lambda x.\lambda y.x$와 $\lambda y.\lambda x.y$입니다. 둘 다 읽으면 $\lambda\lambda v_1 = \mathsf{K}$이므로 (4)에 의해 알파 동치입니다. (나)만으로 이으려면 셋째 이름이 필요합니다.
$$
\begin{aligned}
\lambda_0(\lambda_1 v_0) &\equiv_\alpha \lambda_2(\lambda_1 v_2) \\
&\equiv_\alpha \lambda_2(\lambda_0 v_2) \\
&\equiv_\alpha \lambda_1(\lambda_0 v_1)
\end{aligned}
$$
첫 줄에서 바로 $0$을 $1$로 바꿀 수 없는 것은 $1$이 $\lambda_1 v_0$에 쓰이기 때문입니다.
:::

:::example[길이]
$\lambda_3 v_3$은 기호열 $\langle (9, 3), (7, 3) \rangle$이고 길이가 $2$입니다. 그 값 $\llbracket \lambda_3 v_3 \rrbracket = \lambda v_0$도 길이가 $2$입니다. $\lambda_n$을 기호 하나로 두었기 때문에 (2)에서 길이가 같습니다.
:::

:::counterexample[쓰이는 이름으로 바꾸면 뜻이 달라진다]
(나)의 조건을 어기고 $\lambda_0(\lambda_1 v_0)$에서 $0$을 $1$로 바꾸면 $(\lambda_1 v_0)\{1/0\} = \lambda_1 v_1$이므로 $\lambda_1(\lambda_1 v_1)$이 됩니다. 이것을 읽으면 $\lambda\lambda v_0$이고 $\lambda\lambda v_1$과 다르므로 (4)에 의해 두 항은 알파 동치가 아닙니다.
:::

:::counterexample[자유 변수의 이름은 바꿀 수 없다]
$v_0$과 $v_1$은 알파 동치가 아닙니다. 읽은 값이 서로 다르기 때문입니다. $\lambda_0 v_1$과 $\lambda_0 v_2$도 값이 $\lambda v_2$와 $\lambda v_3$이어서 알파 동치가 아닙니다. 알파 동치에서 바뀌는 것은 묶인 변수의 이름뿐입니다.
:::

## 확인 질문

:::check[$\lambda_0(\lambda_0 v_0)$과 $\lambda_1(\lambda_0 v_0)$은 알파 동치인가?]
그렇습니다. 둘 다 읽으면 $\lambda\lambda v_0$입니다. (나)로도 바로 보입니다. $1$은 $\lambda_0 v_0$에 쓰이지 않고 $(\lambda_0 v_0)\{1/0\} = \lambda_0 v_0$입니다.
:::

:::check[$P \equiv_\alpha Q$이면 $P$와 $Q$의 길이가 같은가?]
같습니다. (4)에 의해 $\llbracket P \rrbracket = \llbracket Q \rrbracket$이고 (2)에 의해 $|P| = |\llbracket P \rrbracket| = |\llbracket Q \rrbracket| = |Q|$입니다. 거꾸로 길이가 같다고 알파 동치인 것은 아닙니다. $v_0$과 $v_1$이 그렇습니다.
:::
