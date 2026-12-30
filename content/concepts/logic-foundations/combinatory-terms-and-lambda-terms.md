---
title: 조합항과 람다 항의 번역
title_en: Translations Between Combinatory Terms and Lambda Terms
aliases: [조합 논리와 람다 계산, S 와 K 로 람다 항 나타내기, translation between combinatory logic and lambda calculus, SK basis]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 조합항의 두 상수를 람다 항 𝖲, 𝖪로 읽는 번역과, 람다 항의 추상화를 괄호 추상화로 바꾸는 번역을 정한다. 람다 항을 조합항으로 옮겼다가 되돌리면 베타 축약으로 처음의 항에 닿으므로, 닫힌 순수한 람다 항은 모두 𝖲와 𝖪의 적용만으로 된 항과 베타 동치이다. 거꾸로 베타 동치인 두 람다 항의 번역이 약한 동치가 아닐 수 있다.
requires: [combinatory-term-and-weak-reduction, weak-reduction-is-confluent, bracket-abstraction, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, substitution-lemma-for-lambda-terms, beta-reduction, confluence-of-a-relation]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "5.4절 The failure of soundness for combinatory algebras, Example 5.8, p.43–45; 5.5절 Lambda algebras, 번역의 Definition 과 Lemma 5.10, 5.11, Exercise 21, p.46; 5.2절 Combinatory completeness, Example 5.2 (d), p.41"
    checked: original
    note: "출처는 이름 있는 람다 항을 알파 동치로 묶어 쓰고 번역을 추상화에 대한 재귀로 적는다. 이 항목의 람다 항은 드브라윈 항이므로 그런 함수가 있다는 것을 (1)에서 보인다. (4)는 Lemma 5.10 이고 출처는 베타 동치로 적으며 증명을 Exercise 21 로 둔다. (6)의 둘째 부분은 Example 5.8 의 두 항을 쓴다. 출처의 괄호 추상화는 적용에서 늘 s 를 쓰므로 번역의 결과가 이 항목의 것과 다를 수 있다. '스스로에게 적용하는 항의 번역'의 𝐒𝐈𝐈는 Example 5.2 (d)의 sii 이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 조합항과 순수한 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, [[lambda-term|람다 항]], 순수한 항과 그 집합 $\Lambda_0$은 람다 항 항목의 것이다. $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것이고, $\lambda x.M$, $M[N/x]$와 세 람다 항 $\mathsf{I} = \lambda x.x$, $\mathsf{K} = \lambda xy.x$, $\mathsf{S} = \lambda xyz.xz(yz)$는 [[named-abstraction|이름 있는 추상화]]의 것이며, $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$는 [[beta-reduction|베타 축약]]의 것이다. 조합항, $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$, $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$는 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 것이고 $\lambda^* x.M$은 [[bracket-abstraction|괄호 추상화]]의 것이다. $x$는 변수이고 $n$은 수이다.

**조합항에서 람다 항으로.** 함수 $\varphi : \mathrm{CL} \to \Lambda_0$을 다음 등식으로 정한다. $P$, $Q$는 조합항이다.
$$
\begin{gathered}
\varphi(v_n) = v_n, \\
\varphi(\mathbf{S}) = \mathsf{S}, \quad \varphi(\mathbf{K}) = \mathsf{K}, \\
\varphi(PQ) = \varphi(P)\varphi(Q)
\end{gathered}
$$

**람다 항에서 조합항으로.** 함수 $\psi : \Lambda_0 \to \mathrm{CL}$로서 모든 수 $n$, 모든 변수 $x$, 모든 순수한 항 $M$, $N$에서
$$
\begin{gathered}
\psi(v_n) = v_n, \\
\psi(MN) = \psi(M)\psi(N), \\
\psi(\lambda x.M) = \lambda^* x.\psi(M)
\end{gathered}
$$
인 것이 정확히 하나 있다.

다음이 성립한다. $P$, $Q$는 조합항이고 $M$, $N$은 순수한 람다 항이다.

1. (자유 변수) $\operatorname{FV}(\varphi(P)) = \operatorname{FV}(P)$이고 $\operatorname{FV}(\psi(M)) = \operatorname{FV}(M)$이다. 특히 두 번역은 닫힌 항을 닫힌 항으로 보낸다.
2. (약한 축약은 베타 축약이 된다) $P \twoheadrightarrow_{\mathrm{w}} Q$이면 $\varphi(P) \twoheadrightarrow_\beta \varphi(Q)$이고, $P =_{\mathrm{w}} Q$이면 $\varphi(P) =_\beta \varphi(Q)$이다.
3. (괄호 추상화의 번역) $\varphi(\lambda^* x.P) \twoheadrightarrow_\beta \lambda x.\varphi(P)$이다.
4. (되돌아오기) $\varphi(\psi(M)) \twoheadrightarrow_\beta M$이다.
5. (대입과 베타 레덱스) $\psi(M[N/x]) = \psi(M)[\psi(N)/x]$이고
   $$\psi((\lambda x.M)N) \twoheadrightarrow_{\mathrm{w}} \psi(M[N/x])$$
   이다.
6. (보존하지 않는 것) $\varphi(\psi(\mathsf{K})) =_\beta \varphi(\mathbf{K})$이지만 $\psi(\mathsf{K}) = \mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$와 $\mathbf{K}$는 약한 동치가 아니다. $\lambda x.\mathsf{I}x \to_\beta \mathsf{I}$이지만 $\psi(\lambda x.\mathsf{I}x) = \mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$와 $\psi(\mathsf{I}) = \mathbf{I}$는 약한 동치가 아니다.
7. (𝖲와 𝖪로 충분하다) $M$이 닫힌 순수한 람다 항이면 $M =_\beta \varphi(P)$인 닫힌 조합항 $P$가 있다. 이때 $\varphi(P)$는 $\mathsf{S}$와 $\mathsf{K}$에서 적용만으로 얻은 항이다.
:::

:::english
Numbers, variables $v_n$, lambda terms, pure terms and their set $\Lambda_0$ are as in "lambda term". $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; $\lambda x.M$, $M[N/x]$ and the three lambda terms $\mathsf{I} = \lambda x.x$, $\mathsf{K} = \lambda xy.x$, $\mathsf{S} = \lambda xyz.xz(yz)$ are as in "named abstraction"; $\to_\beta$, $\twoheadrightarrow_\beta$, $=_\beta$ are as in "beta reduction". Combinatory terms, $\mathrm{CL}$, $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$, $\to_{\mathrm{w}}$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$ are as in "combinatory terms and weak reduction", and $\lambda^* x.M$ is as in "bracket abstraction". Here $x$ is a variable and $n$ is a number.

**From combinatory terms to lambda terms.** Define a function $\varphi : \mathrm{CL} \to \Lambda_0$ by the following equations, where $P$, $Q$ are combinatory terms.
$$
\begin{gathered}
\varphi(v_n) = v_n, \\
\varphi(\mathbf{S}) = \mathsf{S}, \quad \varphi(\mathbf{K}) = \mathsf{K}, \\
\varphi(PQ) = \varphi(P)\varphi(Q)
\end{gathered}
$$

**From lambda terms to combinatory terms.** There is exactly one function $\psi : \Lambda_0 \to \mathrm{CL}$ such that, for all numbers $n$, all variables $x$ and all pure terms $M$, $N$,
$$
\begin{gathered}
\psi(v_n) = v_n, \\
\psi(MN) = \psi(M)\psi(N), \\
\psi(\lambda x.M) = \lambda^* x.\psi(M).
\end{gathered}
$$

The following hold. $P$, $Q$ are combinatory terms and $M$, $N$ are pure lambda terms.

1. (Free variables) $\operatorname{FV}(\varphi(P)) = \operatorname{FV}(P)$ and $\operatorname{FV}(\psi(M)) = \operatorname{FV}(M)$. In particular both translations take closed terms to closed terms.
2. (Weak reduction becomes beta reduction) If $P \twoheadrightarrow_{\mathrm{w}} Q$, then $\varphi(P) \twoheadrightarrow_\beta \varphi(Q)$, and if $P =_{\mathrm{w}} Q$, then $\varphi(P) =_\beta \varphi(Q)$.
3. (Translating bracket abstraction) $\varphi(\lambda^* x.P) \twoheadrightarrow_\beta \lambda x.\varphi(P)$.
4. (There and back) $\varphi(\psi(M)) \twoheadrightarrow_\beta M$.
5. (Substitution and beta redexes) $\psi(M[N/x]) = \psi(M)[\psi(N)/x]$ and
   $$\psi((\lambda x.M)N) \twoheadrightarrow_{\mathrm{w}} \psi(M[N/x]).$$
6. (What is not preserved) $\varphi(\psi(\mathsf{K})) =_\beta \varphi(\mathbf{K})$, but $\psi(\mathsf{K}) = \mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$ and $\mathbf{K}$ are not weakly equivalent. $\lambda x.\mathsf{I}x \to_\beta \mathsf{I}$, but $\psi(\lambda x.\mathsf{I}x) = \mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$ and $\psi(\mathsf{I}) = \mathbf{I}$ are not weakly equivalent.
7. ($\mathsf{S}$ and $\mathsf{K}$ suffice) If $M$ is a closed pure lambda term, then there is a closed combinatory term $P$ with $M =_\beta \varphi(P)$. Here $\varphi(P)$ is a term obtained from $\mathsf{S}$ and $\mathsf{K}$ by application alone.
:::

## 직관

두 언어 사이의 사전을 양쪽으로 만듭니다. 조합항을 람다 항으로 옮기는 쪽은 쉽습니다. 부품 $\mathbf{S}$, $\mathbf{K}$가 하는 일을 $\lambda$로 적은 설명서 $\mathsf{S}$, $\mathsf{K}$로 바꿔 끼우면 됩니다. 거꾸로는 $\lambda$를 만날 때마다 괄호 추상화로 배관을 놓습니다.

(4)는 람다 항을 조합항으로 옮겼다가 다시 읽으면 길고 복잡한 항이 되지만, 계산하면 처음의 항이 나온다는 것입니다. 번역하면서 잃은 것이 없습니다. 그 결과가 (7)입니다. 닫힌 순수한 람다 항이 아무리 많은 변수를 묶고 있어도, 베타 동치까지는 $\mathsf{S}$와 $\mathsf{K}$ 두 개를 이어 붙여 만들 수 있습니다.

그러나 "같다"의 뜻까지 옮겨지지는 않습니다. 람다 계산에서는 $\lambda$ 안쪽을 줄여도 됩니다. 조합항에서는 적용을 묶던 $\lambda$가 인수를 기다리는 $\mathbf{S}$로 바뀌어 있어서, 묶인 변수가 든 안쪽의 계산이 인수가 올 때까지 시작되지 않을 수 있습니다. (6)의 $\lambda x.\mathsf{I}x$가 그런 예입니다. 베타 축약의 규칙 가운데 번역을 견디지 못하는 것은 "$M$과 $N$이 같으면 $\lambda x.M$과 $\lambda x.N$이 같다"입니다. 레덱스를 줄이는 규칙은 (5)에 의해, 적용에 관한 규칙은 정의에 의해 그대로 옮겨집니다.

이것은 조합 대수를 람다 계산의 뜻으로 삼을 때의 걸림돌입니다. 조합 대수 $\mathrm{CL}/{=_{\mathrm{w}}}$에서 람다 항 $M$의 값을 $\psi(M)$의 동치류로 정하면, 베타 동치인 $\lambda x.\mathsf{I}x$와 $\mathsf{I}$의 값이 서로 다릅니다.

## 증명

:::idea
$\psi$가 있다는 것은 묶인 자리를 $0$번 변수로 보고 그것을 괄호 추상화한 뒤 나머지 번호를 하나씩 내리는 재귀로 보입니다. (3)과 (4)는 괄호 추상화의 정의와 이름을 쓰는 귀납을 따라갑니다.
:::

:::hint
$\psi$의 셋째 등식을 보이려면 먼저 $\psi$가 이름 바꾸기와 자리를 바꾼다는 것, 곧 $\psi(\operatorname{ren}_\xi(M)) = \operatorname{ren}_\xi(\psi(M))$을 보이세요. 괄호 추상화의 (3)의 (iii)이 필요합니다.
:::

:::hint
(3)의 적용의 경우에는 $z$가 $A$와 $B$에 자유롭게 나오지 않으면 $\mathsf{S}AB \twoheadrightarrow_\beta \lambda z.Az(Bz)$라는 것을 먼저 보이고, $z$로 $x$ 자신을 쓰세요.
:::

:::proof
람다 항의 진술을 "항의 (3)", [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (2)", 람다 항의 자유 변수의 진술을 "FV 의 (2)", 이름 있는 추상화의 진술을 "이름의 (6)", [[substitution-lemma-for-lambda-terms|람다 항의 대입 보조정리]]의 진술을 "보조정리의 (2)", 베타 축약의 진술을 "베타의 (10)", 조합항과 약한 축약의 진술을 "조합항의 (2)", 괄호 추상화의 진술을 "괄호의 (3)"처럼 인용한다. $\operatorname{ren}_\xi$와 $\xi{\uparrow}$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이다.

$\varphi$는 조합항의 (2)에 의해 하나 정해진다. $\mathsf{S}$, $\mathsf{K}$와 변수는 순수한 항이고 순수한 항의 적용은 순수한 항이므로 값은 $\Lambda_0$에 든다.

**$\psi$가 있다.** $\pi$를 $\pi(0) = 0$, $\pi(m + 1) = m$인 이름 바꾸기라 하고 조합항 $Q$에 대하여
$$D(Q) = \operatorname{ren}_\pi(\lambda^* v_0.Q)$$
로 둔다. 항의 (3)에 의해 함수 $\psi : \Lambda \to \mathrm{CL}$로서 $\psi(v_n) = v_n$, $\psi(\mathsf{c}_n) = v_0$, $\psi(MN) = \psi(M)\psi(N)$, $\psi(\lambda M) = D(\psi(M))$인 것이 있다. 이것을 $\Lambda_0$으로 제한한 것이 구하는 함수임을 보인다. 셋째 등식만 남았다.

*사실 가. 모든 조합항 $Q$와 이름 바꾸기 $\xi$에서 $\operatorname{ren}_\xi(D(Q)) = D(\operatorname{ren}_{\xi{\uparrow}}(Q))$이다.* $m \ne 0$이면 $\xi{\uparrow}(m) \ne 0 = \xi{\uparrow}(0)$이므로 괄호의 (3)(iii)에 의해 $\operatorname{ren}_{\xi{\uparrow}}(\lambda^* v_0.Q) = \lambda^* v_0.\operatorname{ren}_{\xi{\uparrow}}(Q)$이다. $R = \lambda^* v_0.Q$라 하면 합성의 (2)에 의해 보일 것은 $\operatorname{ren}_{\xi \circ \pi}(R) = \operatorname{ren}_{\pi \circ \xi{\uparrow}}(R)$이다. 괄호의 (1)에 의해 $0 \notin \operatorname{FV}(R)$이고, $m + 1$에서 두 이름 바꾸기의 값은 모두 $\xi(m)$이다. FV 의 (2)에 의해 등식이 성립한다.

*사실 나. 순수한 항 $M$과 이름 바꾸기 $\xi$에서 $\psi(\operatorname{ren}_\xi(M)) = \operatorname{ren}_\xi(\psi(M))$이다.* 모든 $\xi$에 대한 주장으로 두고 $M$에 대한 귀납법(항의 (6))을 쓴다. 변수와 적용의 경우는 정의이다. 추상화의 경우는 귀납 가정과 사실 가에 의해
$$
\begin{aligned}
\psi(\operatorname{ren}_\xi(\lambda M)) &= D(\psi(\operatorname{ren}_{\xi{\uparrow}}(M))) \\
&= D(\operatorname{ren}_{\xi{\uparrow}}(\psi(M))) \\
&= \operatorname{ren}_\xi(D(\psi(M))) \\
&= \operatorname{ren}_\xi(\psi(\lambda M))
\end{aligned}
$$
이다.

이제 $x = v_n$이라 하고, $\xi_n$을 $\xi_n(n) = 0$이고 $m \ne n$이면 $\xi_n(m) = m + 1$인 이름 바꾸기라 하자. $\lambda x.M = \lambda(\operatorname{ren}_{\xi_n}(M))$이고 $\operatorname{ren}_{\xi_n}(M)$은 순수한 항이다. $Q = \psi(M)$으로 두면 사실 나에 의해 $\psi(\lambda x.M) = D(\operatorname{ren}_{\xi_n}(Q))$이다. $m \ne n$이면 $\xi_n(m) \ne 0 = \xi_n(n)$이므로 괄호의 (3)(iii)에 의해 $\lambda^* v_0.\operatorname{ren}_{\xi_n}(Q) = \operatorname{ren}_{\xi_n}(\lambda^* x.Q)$이다. 따라서 합성의 (2)에 의해
$$D(\operatorname{ren}_{\xi_n}(Q)) = \operatorname{ren}_{\pi \circ \xi_n}(\lambda^* x.Q)$$
이다. 괄호의 (1)에 의해 $n \notin \operatorname{FV}(\lambda^* x.Q)$이고 $m \ne n$이면 $\pi(\xi_n(m)) = m$이므로, FV 의 (2)와 합성의 (1)에 의해 오른쪽은 $\lambda^* x.Q$이다.

**$\psi$는 하나뿐이다.** $\psi$와 $\psi'$이 등식을 만족한다고 하자. 순수한 항이 아니거나 $\psi$와 $\psi'$의 값이 같은 항 전체의 집합에 이름의 (6)을 $E = \emptyset$으로 쓴다. 적용과 $\lambda x.M$이 순수한 항이면 그 성분과 $M$도 순수한 항이므로(항의 (6), 이름의 (7)) 등식에 의해 조건이 성립한다.

**(1)** $\varphi$는 조합항에 대한 귀납법이다. $\mathsf{S}$, $\mathsf{K}$는 닫힌 항이고 나머지는 $\operatorname{FV}$의 등식이다. $\psi$는 이름의 (6)을 쓰는 귀납법이고(여기와 아래에서 순수하지 않은 항에는 아무것도 주장하지 않는다), 추상화에서는 괄호의 (1)과 이름의 (2)에 의해 양쪽이 $\operatorname{FV}(M) - \{x\}$이다.

**(2)** $\varphi(P) \twoheadrightarrow_\beta \varphi(Q)$라는 $\mathrm{CL}$ 위의 관계는 베타의 (2)에 의해 적용에 맞고, 베타의 (10)에 의해 $\varphi(\mathbf{K}PQ) = \mathsf{K}\varphi(P)\varphi(Q) \twoheadrightarrow_\beta \varphi(P)$이고 $\mathbf{S}$에서도 같으므로 $B_{\mathrm{w}}$를 포함한다. 따라서 $\to_{\mathrm{w}}$를 포함한다. [[confluence-of-a-relation|합류하는 관계]]의 (5)를 쓴다.

**(3)** 먼저 두 사실을 보인다. $A$, $B$는 람다 항이고 $z$는 변수이다.

*사실 다. $z \notin \operatorname{FV}(A)$이면 $\mathsf{K}A \to_\beta \lambda z.A$이다.* $z$와 다른 변수 $y$로 $\mathsf{K} = \lambda y.\lambda z.y$로 쓴다(이름의 (8)). 베타의 (8)과 보조정리의 (2)에 의해 $\mathsf{K}A \to_\beta (\lambda z.y)[A/y] = \lambda z.A$이다.

*사실 라. $z \notin \operatorname{FV}(A) \cup \operatorname{FV}(B)$이면 $\mathsf{S}AB \twoheadrightarrow_\beta \lambda z.Az(Bz)$이다.* FV 의 (1)에 의해 $\operatorname{FV}(A)$에 들지 않고 $z$와 다른 변수 $w$가 있고, $z$, $w$와 다른 변수 $y$가 있다. $\mathsf{S} = \lambda y.\lambda w.\lambda z.yz(wz)$로 쓰면(이름의 (8)) 베타의 (8)과 보조정리의 (1), (2)에 의해
$$
\begin{aligned}
\mathsf{S}AB &\to_\beta (\lambda w.\lambda z.yz(wz))[A/y]B \\
&= (\lambda w.\lambda z.Az(wz))B \\
&\to_\beta (\lambda z.Az(wz))[B/w] \\
&= \lambda z.Az(Bz)
\end{aligned}
$$
이다. 마지막 등식에서 $w \notin \operatorname{FV}(A)$이므로 보조정리의 (3)에 의해 $A[B/w] = A$이다.

이제 $P$에 대한 귀납법으로 (3)을 보인다. $x \notin \operatorname{FV}(P)$이면 (1)에 의해 $x \notin \operatorname{FV}(\varphi(P))$이고, 사실 다에 의해 $\varphi(\mathbf{K}P) = \mathsf{K}\varphi(P) \to_\beta \lambda x.\varphi(P)$이다. $P = x$이면 사실 라와 베타의 (10), (8)에 의해
$$
\begin{aligned}
\varphi(\mathbf{I}) = \mathsf{S}\mathsf{K}\mathsf{K} &\twoheadrightarrow_\beta \lambda x.\mathsf{K}x(\mathsf{K}x) \\
&\twoheadrightarrow_\beta \lambda x.x
\end{aligned}
$$
이다. $P = P_1P_2$이고 $x \in \operatorname{FV}(P)$이면 $A = \varphi(\lambda^* x.P_1)$, $B = \varphi(\lambda^* x.P_2)$로 둔다. (1)과 괄호의 (1)에 의해 $x \notin \operatorname{FV}(A) \cup \operatorname{FV}(B)$이므로 사실 라를 $z = x$로 쓸 수 있다. 귀납 가정에 의해 $A \twoheadrightarrow_\beta \lambda x.\varphi(P_1)$이므로 $Ax \twoheadrightarrow_\beta (\lambda x.\varphi(P_1))x \to_\beta \varphi(P_1)[x/x] = \varphi(P_1)$이고 $B$도 같다. 베타의 (2)와 (8)에 의해
$$
\begin{aligned}
\varphi(\lambda^* x.P) &= \mathsf{S}AB \\
&\twoheadrightarrow_\beta \lambda x.Ax(Bx) \\
&\twoheadrightarrow_\beta \lambda x.\varphi(P_1)\varphi(P_2) \\
&= \lambda x.\varphi(P)
\end{aligned}
$$
이다.

**(4)** 이름의 (6)을 쓰는 귀납법이다. 변수에서는 두 변이 같고, 적용에서는 귀납 가정과 베타의 (2)이다. 추상화에서는 (3)과 귀납 가정과 베타의 (8)에 의해
$$
\begin{aligned}
\varphi(\psi(\lambda x.M)) &= \varphi(\lambda^* x.\psi(M)) \\
&\twoheadrightarrow_\beta \lambda x.\varphi(\psi(M)) \\
&\twoheadrightarrow_\beta \lambda x.M
\end{aligned}
$$
이다.

**(5)** $x = v_n$이라 하고 $E = \operatorname{FV}(N) \cup \{n\}$으로 둔다. FV 의 (1)에 의해 $E$는 위로 유계이므로 이름의 (6)을 쓸 수 있다. 변수 $v_m$에서는 $m = n$이면 양쪽이 $\psi(N)$이고 아니면 양쪽이 $v_m$이다. 적용에서는 보조정리의 (1)과 귀납 가정이다. $m \notin E$이고 $y = v_m$이면 보조정리의 (2), 귀납 가정, 괄호의 (3)(i)에 의해
$$
\begin{aligned}
&\psi((\lambda y.M)[N/x]) \\
&= \psi(\lambda y.(M[N/x])) \\
&= \lambda^* y.\bigl(\psi(M)[\psi(N)/x]\bigr) \\
&= (\lambda^* y.\psi(M))[\psi(N)/x] \\
&= \psi(\lambda y.M)[\psi(N)/x]
\end{aligned}
$$
이다. (1)에 의해 $y \notin \operatorname{FV}(\psi(N))$이므로 괄호의 (3)(i)을 쓸 수 있다. 둘째 식은 괄호의 (2)에 의해 $(\lambda^* x.\psi(M))\psi(N) \twoheadrightarrow_{\mathrm{w}} \psi(M)[\psi(N)/x]$라는 것이다.

**(6)** (4)에 의해 $\varphi(\psi(\mathsf{K})) =_\beta \mathsf{K} = \varphi(\mathbf{K})$이다. $x$와 $y$가 다르면 $\psi(\lambda y.x) = \lambda^* y.x = \mathbf{K}x$이고 $\psi(\mathsf{K}) = \lambda^* x.\mathbf{K}x = \mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$이다. $\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$와 $\mathbf{K}$는 조합항의 (8)에 의해 서로 다른 정규형이므로 [[weak-reduction-is-confluent|약한 축약의 합류]]의 (2)에 의해 약한 동치가 아니다. 다음으로 베타의 (10)과 (8)에 의해 $\lambda x.\mathsf{I}x \to_\beta \lambda x.x = \mathsf{I}$이다. $\psi(\mathsf{I}) = \lambda^* x.x = \mathbf{I}$이므로 $\psi(\lambda x.\mathsf{I}x) = \lambda^* x.\mathbf{I}x$이고, 나머지는 괄호의 (6)이다.

**(7)** $P = \psi(M)$으로 둔다. (1)에 의해 닫힌 조합항이고 (4)에 의해 $\varphi(P) =_\beta M$이다. $P$에는 변수가 나오지 않으므로 $\varphi$의 등식에 의해 $\varphi(P)$는 $\mathsf{S}$와 $\mathsf{K}$에서 적용만으로 얻은 항이다.
:::

## 예시와 반례

:::example[스스로에게 적용하는 항의 번역]
$\psi(\lambda x.xx) = \lambda^* x.xx = \mathbf{S}\mathbf{I}\mathbf{I}$입니다. 되돌리면 $\varphi(\mathbf{S}\mathbf{I}\mathbf{I}) = \mathsf{S}(\mathsf{S}\mathsf{K}\mathsf{K})(\mathsf{S}\mathsf{K}\mathsf{K})$이고, 이 항은 $\lambda x.\mathsf{S}\mathsf{K}\mathsf{K}x(\mathsf{S}\mathsf{K}\mathsf{K}x)$를 거쳐 $\lambda x.xx$로 갑니다. $\boldsymbol{\Omega} = (\lambda x.xx)(\lambda x.xx)$의 번역은 $\mathbf{S}\mathbf{I}\mathbf{I}(\mathbf{S}\mathbf{I}\mathbf{I})$입니다.
:::

:::example[두 인수를 바꾸는 항]
서로 다른 $x$, $y$에서 $\psi(\lambda xy.yx) = \lambda^* xy.yx = \mathbf{S}(\mathbf{K}(\mathbf{S}\mathbf{I}))(\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I})$입니다. (7)에 의해 $\lambda xy.yx$는 $\mathsf{S}(\mathsf{K}(\mathsf{S}(\mathsf{S}\mathsf{K}\mathsf{K})))(\mathsf{S}(\mathsf{K}\mathsf{K})(\mathsf{S}\mathsf{K}\mathsf{K}))$와 베타 동치입니다.
:::

:::counterexample[정규형이 아닌 항의 번역이 정규형인 예]
$\lambda x.\mathsf{I}x$는 $\mathsf{I}x$를 줄일 수 있으므로 베타 정규형이 아닙니다. 그 번역 $\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{I}$는 약한 축약의 정규형입니다. 람다 항에서 줄일 수 있는 자리가 번역에서도 줄일 수 있는 자리가 된다고 기대할 수 없습니다.
:::

## 확인 질문

:::check[(4)에서 $\varphi(\psi(M)) = M$이라고 할 수는 없는가?]
변수와 변수끼리의 적용에서는 등호가 성립합니다. $M = \lambda x.x$이면 $\varphi(\psi(M)) = \mathsf{S}\mathsf{K}\mathsf{K}$는 적용이고 $M$은 추상화이므로 서로 다른 항입니다.
:::

:::check[$P =_{\mathrm{w}} Q$가 아니라는 것을 $\varphi$로 보일 수 있는가?]
$\varphi(P)$와 $\varphi(Q)$가 베타 동치가 아니면 (2)에 의해 $P$와 $Q$는 약한 동치가 아닙니다. 베타 동치이면 이 방법으로는 아무 결론도 얻지 못합니다. $\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}$와 $\mathbf{K}$가 그런 경우이고, 그때는 약한 축약의 정규형을 견주어야 합니다.
:::
