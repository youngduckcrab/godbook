---
title: 에타 축약
title_en: Eta Reduction
aliases: [람다 항의 에타 축약, 베타–에타 축약, 베타–에타 동치, 람다 항의 외연성, eta reduction, beta-eta reduction, beta-eta equivalence, extensionality rule]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: x 가 M 에 자유롭게 나오지 않을 때 λx.Mx 를 M 으로 바꾸는 것이 에타 축약이다. 한 걸음에 길이가 정확히 셋 줄고 자유 변수는 그대로이며, 대입과 이름 바꾸기에 맞는다는 것을 보인다. 베타 축약과 합친 베타–에타 동치는, 새 변수를 주었을 때 같은 두 항은 같다는 외연성을 더한 것과 일치한다.
requires: [beta-reduction, confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, church-rosser-theorem, closure-under-operations, equivalence-relation, set-operations]
sources:
  - ref: selinger-lambda-calculus
    loc: "4.1절 Extensionality, p.26–27; 4.2절, Corollary 4.5, p.29"
    checked: original
    note: "출처는 규칙 (ext)와 (η)를 두고 둘이 같은 동치를 준다는 것을 보인다. (6)이 그것이다. 'λx.yx 와 y 는 베타 동치가 아니다'는 Corollary 4.5 의 예와 같은 꼴이다. (7)이 그 예를 드브라윈 항으로 적은 것이다. 출처는 이름 있는 항을 쓰고, 이 항목은 드브라윈 항의 규칙으로 정한 뒤 (5)에서 이름을 쓴 꼴을 얻는다."
  - ref: open-logic-project-text
    loc: "η-conversion 절, 에타 축약의 Definition 들과 외연성의 Definition, 둘이 같다는 정리, content/lambda-calculus/syntax/eta.tex:18–56, 65–67"
    checked: original
    note: "출처는 에타 축약을 적용과 추상화에 맞는 가장 작은 관계로 정한다. 에타 규칙을 더한 동치와 외연성 규칙을 더한 동치가 같다는 정리가 (6)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, 길이 $|M|$은 람다 항 항목의 것이고, $\mathsf{s}$, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$는 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x.M$은 [[named-abstraction|이름 있는 추상화]]의 것이다. 적용과 추상화에 맞는 관계, $R_\Lambda$, $B_\beta$, $\to_\beta$는 [[beta-reduction|베타 축약]]의 것이고, $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$, 정규형은 [[confluence-of-a-relation|합류하는 관계]]의 것이다. $M$, $N$, $P$, $L$은 항이다.

**에타 축약.** $\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)$ 꼴의 항을 **에타 레덱스**(eta redex)라 한다.
$$B_\eta = \{(\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0), M) : M \in \Lambda\}$$
로 두고, $B_\eta$를 포함하고 적용과 추상화에 맞는 가장 작은 관계 $\operatorname{Clo}_{R_\Lambda}(B_\eta)$를 $\to_\eta$로 쓴다. $M \to_\eta M'$이면 $M$이 $M'$으로 **에타 축약의 한 걸음**에 간다고 한다. 합집합 $\to_\beta \cup \to_\eta$를 $\to_{\beta\eta}$로 쓴다. 두 관계의 여러 걸음과 앞뒤로 이은 관계를 $\twoheadrightarrow_\eta$, $=_\eta$, $\twoheadrightarrow_{\beta\eta}$, $=_{\beta\eta}$로 쓰고, $M =_{\beta\eta} N$이면 $M$과 $N$이 **베타–에타 동치**라고 한다. $\to_{\beta\eta}$에 대한 정규형을 **베타–에타 정규형**이라 한다.

다음이 성립한다. $n$은 수이다.

1. (한 걸음의 꼴) 원자 항에서 나가는 $\to_\eta$의 걸음은 없다. $MN \to_\eta P$인 것은 정확히 $P = M'N$이고 $M \to_\eta M'$인 $M'$이 있거나, $P = MN'$이고 $N \to_\eta N'$인 $N'$이 있을 때이다. $\lambda M \to_\eta P$인 것은 정확히 다음 가운데 적어도 하나가 성립할 때이다.
   - (i) $P = \lambda M'$이고 $M \to_\eta M'$인 $M'$이 있다.
   - (ii) $M = \operatorname{ren}_{\mathsf{s}}(P)v_0$이다.
2. (길이와 자유 변수) $M \to_\eta^n N$이면 $|N| = |M| - 3n$이고 $\operatorname{FV}(N) = \operatorname{FV}(M)$이다. 따라서 $3n < |M|$이고, 모든 항 $M$에는 $M \twoheadrightarrow_\eta N$인 $\to_\eta$에 대한 정규형 $N$이 있다.
3. (대입) $M \to_\eta M'$이면 모든 대입 $\sigma$에서 $\operatorname{sub}_\sigma(M) \to_\eta \operatorname{sub}_\sigma(M')$이고 모든 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(M) \to_\eta \operatorname{ren}_\xi(M')$이다. 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m) \twoheadrightarrow_\eta \sigma'(m)$이면 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_\eta \operatorname{sub}_{\sigma'}(M)$이다. 특히 $N \twoheadrightarrow_\eta N'$이면 $M[N] \twoheadrightarrow_\eta M[N']$이다.
4. (이름 바꾸기 되읽기) $\operatorname{ren}_\xi(M) \to_\eta P$인 것은 정확히 $P = \operatorname{ren}_\xi(M')$이고 $M \to_\eta M'$인 $M'$이 있을 때이다.
5. (이름을 쓴 꼴) $x$가 변수이고 $x \notin \operatorname{FV}(M)$이면 $\lambda x.Mx = \lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)$이고 $\lambda x.Mx \to_\eta M$이다. $M \to_\eta M'$이면 $\lambda x.M \to_\eta \lambda x.M'$이다.
6. (외연성) $\Lambda$ 위의 관계 $E$가 **외연적**이라는 것은 $x \notin \operatorname{FV}(M) \cup \operatorname{FV}(N)$인 변수 $x$에서 $Mx \mathrel{E} Nx$일 때마다 $M \mathrel{E} N$이라는 것이다. $E$가 $B_\beta$를 포함하고 적용과 추상화에 맞는 [[equivalence-relation|동치관계]]이면, $E$가 외연적인 것은 정확히 $E$가 $B_\eta$를 포함할 때이다. $=_{\beta\eta}$는 $B_\beta$를 포함하고 적용과 추상화에 맞고 외연적인 동치관계 가운데 가장 작은 것이다.
7. (베타로는 얻을 수 없다) $\lambda(v_1v_0) \to_\eta v_0$이지만 $\lambda(v_1v_0)$과 $v_0$은 베타 동치가 아니다.
:::

:::english
Numbers, variables $v_n$, atomic terms, lambda terms, their set $\Lambda$ and the length $|M|$ are as in "lambda term"; $\mathsf{s}$, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ is as in "free variables of a lambda term"; $\lambda x.M$ is as in "named abstraction". Compatible relations, $R_\Lambda$, $B_\beta$ and $\to_\beta$ are as in "beta reduction", and $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$ and normal forms are as in "confluent relation". $M$, $N$, $P$, $L$ are terms.

**Eta reduction.** A term of the form $\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)$ is called an **eta redex**. Put
$$B_\eta = \{(\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0), M) : M \in \Lambda\}$$
and write $\to_\eta$ for $\operatorname{Clo}_{R_\Lambda}(B_\eta)$, the smallest compatible relation containing $B_\eta$. If $M \to_\eta M'$, we say that $M$ goes to $M'$ in **one step of eta reduction**. The union $\to_\beta \cup \to_\eta$ is written $\to_{\beta\eta}$. The several-step relations and the relations of steps in both directions of these two are written $\twoheadrightarrow_\eta$, $=_\eta$, $\twoheadrightarrow_{\beta\eta}$, $=_{\beta\eta}$, and if $M =_{\beta\eta} N$, we say that $M$ and $N$ are **beta-eta equivalent**. A normal form for $\to_{\beta\eta}$ is called a **beta-eta normal form**.

The following hold, where $n$ is a number.

1. (Shape of a step) No step of $\to_\eta$ leaves an atomic term. $MN \to_\eta P$ exactly when there is $M'$ with $P = M'N$ and $M \to_\eta M'$, or there is $N'$ with $P = MN'$ and $N \to_\eta N'$. $\lambda M \to_\eta P$ exactly when at least one of the following holds.
   - (i) There is $M'$ with $P = \lambda M'$ and $M \to_\eta M'$.
   - (ii) $M = \operatorname{ren}_{\mathsf{s}}(P)v_0$.
2. (Length and free variables) If $M \to_\eta^n N$, then $|N| = |M| - 3n$ and $\operatorname{FV}(N) = \operatorname{FV}(M)$. Hence $3n < |M|$, and for every term $M$ there is a normal form $N$ for $\to_\eta$ with $M \twoheadrightarrow_\eta N$.
3. (Substitution) If $M \to_\eta M'$, then $\operatorname{sub}_\sigma(M) \to_\eta \operatorname{sub}_\sigma(M')$ for every substitution $\sigma$ and $\operatorname{ren}_\xi(M) \to_\eta \operatorname{ren}_\xi(M')$ for every renaming $\xi$. If $\sigma(m) \twoheadrightarrow_\eta \sigma'(m)$ for all $m \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) \twoheadrightarrow_\eta \operatorname{sub}_{\sigma'}(M)$. In particular, if $N \twoheadrightarrow_\eta N'$, then $M[N] \twoheadrightarrow_\eta M[N']$.
4. (Reading back a renaming) $\operatorname{ren}_\xi(M) \to_\eta P$ exactly when there is $M'$ with $P = \operatorname{ren}_\xi(M')$ and $M \to_\eta M'$.
5. (With names) If $x$ is a variable with $x \notin \operatorname{FV}(M)$, then $\lambda x.Mx = \lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)$ and $\lambda x.Mx \to_\eta M$. If $M \to_\eta M'$, then $\lambda x.M \to_\eta \lambda x.M'$.
6. (Extensionality) A relation $E$ on $\Lambda$ is **extensional** if, whenever $Mx \mathrel{E} Nx$ for a variable $x \notin \operatorname{FV}(M) \cup \operatorname{FV}(N)$, we have $M \mathrel{E} N$. If $E$ is a compatible equivalence relation containing $B_\beta$, then $E$ is extensional exactly when $E$ contains $B_\eta$. $=_{\beta\eta}$ is the smallest extensional compatible equivalence relation containing $B_\beta$.
7. (Not obtained from beta) $\lambda(v_1v_0) \to_\eta v_0$, but $\lambda(v_1v_0)$ and $v_0$ are not beta equivalent.
:::

## 직관

함수 $f$와 "$x$를 받아 $f(x)$를 내놓는 함수"는 같은 일을 합니다. 자판기 앞에 사람을 세워 두고 동전을 받아 그대로 자판기에 넣어 주게 해도, 나오는 음료는 같습니다. 에타 축약은 이 심부름꾼을 치우는 규칙입니다. $\lambda x.Mx$가 심부름꾼이 붙은 것이고 $M$이 원래의 것입니다.

조건 $x \notin \operatorname{FV}(M)$이 필요한 까닭은 $M$이 $x$를 이미 쓰고 있으면 심부름꾼이 받은 값이 $M$ 안에도 들어가기 때문입니다. 드브라윈 항에서는 이 조건이 $\operatorname{ren}_{\mathsf{s}}(M)$이라는 꼴 안에 들어 있습니다. $\lambda$ 안에서 $0$번을 쓰지 않는 항은 바로 $\operatorname{ren}_{\mathsf{s}}(M)$ 꼴의 항입니다.

베타 축약에서는 항이 길어질 수 있지만 에타 축약은 언제나 기호 셋을 지웁니다. $\lambda$, $@$, $v_0$입니다. 그래서 에타 축약만으로는 끝없이 갈 수 없습니다.

(6)은 에타의 뜻입니다. 두 함수에 새 변수를 주어 결과가 같으면 두 함수를 같다고 보는 원리가 외연성인데, 베타 동치에 이 원리를 더한 것이 정확히 베타–에타 동치입니다. (7)은 베타만으로는 이 원리가 성립하지 않는다는 것을 보여 줍니다.

## 성질의 증명

:::idea
베타 축약에서와 같이 한 걸음에 관한 주장은 $B_\eta$의 쌍에서 확인하고 적용과 추상화에 맞는지 봅니다. $B_\eta$의 쌍에서 쓰는 사실은 $\operatorname{ren}_{\mathsf{s}}$가 단사라는 것과, 밀어 올리기가 대입과 자리를 바꾼다는 것입니다.
:::

:::hint
(4)에서 $\operatorname{ren}_{\xi{\uparrow}}(L) = \operatorname{ren}_{\mathsf{s}}(P)v_0$이면 $L = Av_0$이고 $0 \notin \operatorname{FV}(A)$라는 것을 보이세요.
:::

:::hint
(6)에서 외연성으로 $B_\eta$를 얻으려면, 새 변수 $x$로 $(\lambda x.Mx)x$를 베타로 한 걸음 줄여 보세요.
:::

:::proof
람다 항의 진술을 "항의 (2)", [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (7)", 람다 항의 자유 변수의 진술을 "FV 의 (5)", 베타 축약의 진술을 "베타의 (2)", 합류하는 관계의 진술을 "관계의 (5)"처럼 인용한다.

**(1)** [[closure-under-operations|닫힌 가장 작은 부분집합]]의 (5)에 의해 $\to_\eta$의 쌍은 $B_\eta$의 원소이거나 $R_\Lambda$의 규칙의 결론이다. $B_\eta$의 원소의 왼쪽 성분은 추상화이다. 항의 (2)로 꼴에 따라 나누면 된다.

**(2)** $\operatorname{ren}$은 길이를 바꾸지 않으므로(이름 바꾸기와 동시 대입의 (4)) $|\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)| = |M| + 3$이다. FV 의 (3)에 의해 $\operatorname{FV}(\operatorname{ren}_{\mathsf{s}}(M)v_0)$은 $\operatorname{FV}(M)$의 수에 $1$을 더한 것과 $0$으로 되어 있으므로 $\operatorname{FV}(\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0)) = \operatorname{FV}(M)$이다. "$|M| = |M'| + 3$이고 $\operatorname{FV}(M) = \operatorname{FV}(M')$이다"라는 관계는 항의 (4)와 $\operatorname{FV}$의 등식에 의해 적용과 추상화에 맞으므로 $\to_\eta$를 포함한다. 이것을 $n$번 쓴다. $|N| \ge 1$이므로 $3n < |M|$이다. $M$에서 시작하는 $\to_\eta$의 열의 길이에 상한이 있으므로 가장 긴 것이 있고, 그 끝은 정규형이다.

**(3)** 합성의 (3)과 (4)에 의해, $\sigma{\uparrow}(m + 1) = \operatorname{ren}_{\mathsf{s}}(\sigma(m))$이므로
$$
\begin{aligned}
&\operatorname{sub}_{\sigma{\uparrow}}(\operatorname{ren}_{\mathsf{s}}(M)) \\
&\quad = \operatorname{ren}_{\mathsf{s}}(\operatorname{sub}_\sigma(M))
\end{aligned}
$$
이다. 따라서 $\operatorname{sub}_\sigma$는 쌍 $(\lambda(\operatorname{ren}_{\mathsf{s}}(M)v_0), M)$을 $\operatorname{sub}_\sigma(M)$으로 만든 $B_\eta$의 쌍으로 보낸다. "모든 $\sigma$에서 $\operatorname{sub}_\sigma(M) \to_\eta \operatorname{sub}_\sigma(M')$이다"라는 관계는 적용과 추상화에도 맞으므로 $\to_\eta$를 포함한다. 합성의 (1)에 의해 이름 바꾸기에서도 성립한다.

둘째 문장은 $M$에 대한 귀납법(항의 (1))이다. 변수이면 가정이고 상수이면 두 변이 같다. $\to_\eta$가 적용과 추상화에 맞으므로 관계의 (5)에 의해 $\twoheadrightarrow_\eta$는 적용의 두 성분을 차례로 줄이는 것과 $\lambda$를 붙이는 것에 맞는다. $M = \lambda L$에서 $m \in \operatorname{FV}(L)$이면 $m = 0$이고 $\sigma{\uparrow}(0) = v_0 = \sigma'{\uparrow}(0)$이거나, $m = j + 1$, $j \in \operatorname{FV}(\lambda L)$이고 첫 문장과 관계의 (5)에 의해 $\operatorname{ren}_{\mathsf{s}}(\sigma(j)) \twoheadrightarrow_\eta \operatorname{ren}_{\mathsf{s}}(\sigma'(j))$이다. 그래서 귀납 가정을 쓸 수 있다. 마지막 문장은 $\sigma = N \cdot v$, $\sigma' = N' \cdot v$인 경우이다.

**(4)** 오른쪽이 성립하면 (3)이다. 거꾸로를 모든 $\xi$에 대한 주장으로 두고 $M$에 대한 귀납법으로 보인다. 원자 항에서는 걸음이 없고, 적용과 (1)의 (i)에서는 귀납 가정을 쓴다. $M = \lambda L$이고 (1)의 (ii), 곧 $\operatorname{ren}_{\xi{\uparrow}}(L) = \operatorname{ren}_{\mathsf{s}}(P)v_0$이라 하자. 이름 바꾸기와 동시 대입의 (4)에 의해 $L = AB$이고 $\operatorname{ren}_{\xi{\uparrow}}(A) = \operatorname{ren}_{\mathsf{s}}(P)$, $\operatorname{ren}_{\xi{\uparrow}}(B) = v_0$이다. $B$는 변수이고, $\xi{\uparrow}(j + 1) = \xi(j) + 1 \ne 0$이므로 $B = v_0$이다. $0 \in \operatorname{FV}(A)$이면 FV 의 (3)에 의해 $0 = \xi{\uparrow}(0) \in \operatorname{FV}(\operatorname{ren}_{\mathsf{s}}(P))$가 되어 FV 의 (5)에 어긋난다. 따라서 FV 의 (5)에 의해 $A = \operatorname{ren}_{\mathsf{s}}(K)$인 $K$가 있다. 합성의 (2)에 의해
$$
\begin{aligned}
\operatorname{ren}_{\mathsf{s}}(P) &= \operatorname{ren}_{\xi{\uparrow}}(\operatorname{ren}_{\mathsf{s}}(K)) \\
&= \operatorname{ren}_{\mathsf{s}}(\operatorname{ren}_\xi(K))
\end{aligned}
$$
이고, 합성의 (8)에 의해 $\operatorname{ren}_{\mathsf{s}}$는 단사이므로 $P = \operatorname{ren}_\xi(K)$이다. $M = \lambda(\operatorname{ren}_{\mathsf{s}}(K)v_0) \to_\eta K$이므로 $M' = K$이다.

**(5)** $x = v_n$이라 하면 $\lambda x.Mx = \lambda(\operatorname{ren}_{\xi_n}(M)v_0)$이다. $m \in \operatorname{FV}(M)$이면 $m \ne n$이므로 $\xi_n(m) = m + 1 = \mathsf{s}(m)$이고, FV 의 (2)에 의해 $\operatorname{ren}_{\xi_n}(M) = \operatorname{ren}_{\mathsf{s}}(M)$이다. 둘째 문장은 (3)과, $\to_\eta$가 추상화에 맞는다는 것이다.

**(6)** $E$가 외연적이라 하고 항 $M$을 잡는다. FV 의 (1)에 의해 $x \notin \operatorname{FV}(M)$인 변수 $x$가 있다. $M^+ = \lambda x.Mx$로 두면 이름 있는 추상화의 (2)에 의해 $x \notin \operatorname{FV}(M^+)$이다. 베타의 (8)에 의해 $M^+x \to_\beta (Mx)[x/x] = Mx$이고 $E$는 $\to_\beta$를 포함하므로 $M^+x \mathrel{E} Mx$이다. 외연성에 의해 $M^+ \mathrel{E} M$이고, (5)에 의해 이것은 $B_\eta$의 쌍이다.

거꾸로 $E$가 $B_\eta$를 포함하고 $x \notin \operatorname{FV}(M) \cup \operatorname{FV}(N)$, $Mx \mathrel{E} Nx$라 하자. 베타의 (11)에 의해 $\lambda x.Mx \mathrel{E} \lambda x.Nx$이다. (5)에 의해 $\lambda x.Mx \mathrel{E} M$이고 $\lambda x.Nx \mathrel{E} N$이므로 $M \mathrel{E} N$이다.

$\to_{\beta\eta}$는 적용과 추상화에 맞는 두 관계의 [[set-operations|합집합]]이므로 그것에 맞고, 관계의 (5)에 의해 $=_{\beta\eta}$도 맞는다. 관계의 (3)에 의해 $=_{\beta\eta}$는 $B_\beta$와 $B_\eta$를 포함하는 동치관계이므로 앞에서 보인 것에 의해 외연적이다. $E$가 $B_\beta$를 포함하고 적용과 추상화에 맞고 외연적인 동치관계이면 $E$는 $B_\eta$도 포함한다. 따라서 $\to_\beta$와 $\to_\eta$를 포함하고, 관계의 (3)에 의해 $=_{\beta\eta}$를 포함한다.

**(7)** $\operatorname{ren}_{\mathsf{s}}(v_0) = v_1$이므로 $\lambda(v_1v_0) \to_\eta v_0$이다. 추상화와 변수는 [[church-rosser-theorem|처치–로서 정리]]의 (6)에 의해 베타 동치가 아니다.
:::

## 예시와 반례

:::example[수 1 과 항등 함수]
$f$와 $x$가 서로 다른 변수일 때 $\lambda fx.fx = \lambda\lambda(v_1v_0)$입니다. 안쪽의 $\lambda(v_1v_0)$이 $v_0$으로 가므로 $\lambda fx.fx \to_\eta \lambda f.f = \mathsf{I}$입니다. 길이가 $5$에서 $2$로 셋 줄었습니다.
:::

:::example[λx.yx 와 y 는 베타 동치가 아니다]
$x$와 $y$가 서로 다른 변수이면 $\lambda x.yx \to_\eta y$입니다. 두 항에 아무 항 $N$이나 적용하면 $(\lambda x.yx)N \to_\beta yN$이어서 결과가 같아지지만, 적용하기 전의 두 항은 하나가 추상화이고 하나가 변수여서 베타 동치가 아닙니다.
:::

:::counterexample[새 변수라는 조건을 뺀 에타]
$\lambda x.xx$는 $M = x$일 때의 $\lambda x.Mx$ 꼴이지만 $x \in \operatorname{FV}(M)$입니다. 이것을 $x$로 바꾸는 것은 에타 축약이 아닙니다. 드브라윈 항으로 $\lambda(v_0v_0)$인데, $v_0$은 어떤 항을 밀어 올린 $\operatorname{ren}_{\mathsf{s}}(P)$ 꼴이 아니므로 $\lambda(v_0v_0)$에서 나가는 $\to_\eta$의 걸음은 없습니다.
:::

:::example[베타와 에타가 같은 자리에서 겹치는 항]
$M = \lambda(\mathsf{I}v_0)$은 $\mathsf{I} = \operatorname{ren}_{\mathsf{s}}(\mathsf{I})$이므로 에타 레덱스이고 $M \to_\eta \mathsf{I}$입니다. 몸통의 $\mathsf{I}v_0$은 베타 레덱스여서 $M \to_\beta \lambda v_0 = \mathsf{I}$이기도 합니다. 지우는 기호는 다르지만 결과가 같습니다.
:::

## 확인 질문

:::check[$M \to_\eta M$인 항 $M$이 있는가?]
없습니다. (2)에 의해 한 걸음에 길이가 $3$ 줄어듭니다. 베타 축약에서는 $\boldsymbol{\Omega} \to_\beta \boldsymbol{\Omega}$가 있습니다.
:::

:::check[$\lambda(v_2v_0)$은 에타 축약으로 어디로 가는가?]
$v_2 = \operatorname{ren}_{\mathsf{s}}(v_1)$이므로 $v_1$로 갑니다. $\lambda$가 사라지면서 번호가 하나 내려갑니다.
:::
