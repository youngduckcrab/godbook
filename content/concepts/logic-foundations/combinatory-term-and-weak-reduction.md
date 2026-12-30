---
title: 조합항과 약한 축약
title_en: Combinatory Terms and Weak Reduction
aliases: [조합 논리의 항, 약한 축약, 약한 동치, SKI 계산, combinatory logic, combinatory term, weak reduction, SKI calculus]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 변수와 두 상수 𝐒, 𝐊를 적용만으로 이은 항이 조합항이다. 𝐊MN 을 M 으로, 𝐒MNP 를 MP(NP) 로 바꾸는 규칙이 약한 축약이고, 묶인 변수가 없어 대입이 기호를 바꾸어 넣는 일로 끝난다. 한 걸음의 꼴과 정규형의 꼴, 대입과의 관계를 보이고, 항등 함수의 일을 하는 𝐈 = 𝐒𝐊𝐊를 정한다.
requires: [lambda-term, renaming-and-simultaneous-substitution, free-variables-of-a-lambda-term, named-abstraction, confluence-of-a-relation, closure-under-operations, relation, equivalence-relation]
sources:
  - ref: selinger-lambda-calculus
    loc: "5.3절 Combinatory algebras, Example 5.6 과 Exercise 20, p.43; 5.2절 Combinatory completeness, Example 5.2, p.41"
    checked: original
    note: "출처는 변수와 S, K 에서 적용으로 만든 항의 집합 C 와 그 위의 한 걸음 축약을 정한다. 이 항목은 그것을 람다 항의 집합 안에서 상수 둘만 허락하고 추상화를 뺀 부분집합으로 정한다. 출처는 이 축약을 아래 글자 c 로, 이 항목은 w 로 쓴다. 𝐈 = 𝐒𝐊𝐊는 5.2절 Example 5.2 (a)(p.41)의 i = skk 와 같다. '제자리로 돌아오는 조합항'의 𝐒𝐈𝐈는 같은 Example 의 (d) sii 이고, '𝐒𝐊 는 두 인수를 받아야 𝐊𝐈 와 같은 일을 한다'의 𝐊𝐈는 (c) ki 이다."
  - ref: cslib-lean
    loc: "Cslib/Languages/CombinatoryLogic/Defs.lean:44–53, SKI; 같은 파일:78–88, Red; Cslib/Languages/CombinatoryLogic/Basic.lean:161–166, R; 203–209, Del"
    checked: original
    note: "출처의 항에는 변수가 없고 I 가 셋째 상수이며, I 를 줄이는 규칙이 따로 있다. R 은 x 와 y 를 받아 yx 로 가는 항으로 '두 인수의 순서를 바꾸는 조합항'과 같은 일을 하고, Del 은 x 를 받아 xx 로 가는 항으로 '제자리로 돌아오는 조합항'의 W 와 같은 일을 한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 조합항과 순수한 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 기호 $\lambda$, 변수 $v_n$, 상수 $\mathsf{c}_n$, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, 머리와 인수, $MN_1 \cdots N_k$는 람다 항 항목의 것이다. $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$는 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $M[N/x]$는 [[named-abstraction|이름 있는 추상화]]의 것이고, 규칙과 닫힘은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다.

**조합항.** $\mathbf{S} = \mathsf{c}_0$, $\mathbf{K} = \mathsf{c}_1$로 둔다. 기호 $\lambda$가 나오지 않고, $\mathbf{S}$와 $\mathbf{K}$ 말고는 상수의 기호가 나오지 않는 람다 항을 **조합항**(combinatory term)이라 하고 그 전체의 집합을 $\mathrm{CL}$로 쓴다. 조합항은 람다 항이므로 자유 변수, 닫힌 항, 대입은 람다 항의 것을 그대로 쓴다. 굵은 글자 $\mathbf{S}$, $\mathbf{K}$는 상수이고, 이름 있는 추상화의 $\mathsf{S}$, $\mathsf{K}$는 추상화이므로 서로 다른 항이다.

**약한 축약.** $\mathrm{CL}$ 위의 [[relation|관계]] $T$가 **적용에 맞는다**는 것은 $M \mathrel{T} M'$일 때마다 모든 조합항 $N$에서 $MN \mathrel{T} M'N$이고 $NM \mathrel{T} NM'$이라는 것이다. $\mathrm{CL} \times \mathrm{CL}$ 위의 규칙 가운데 전제가 $(M, M')$ 하나이고 결론이 $(MN, M'N)$이나 $(NM, NM')$인 것 전체의 집합을 $R_{\mathrm{CL}}$이라 하고
$$
\begin{aligned}
B_{\mathrm{w}} = {} &\{(\mathbf{K}MN, M) : M, N \in \mathrm{CL}\} \\
&\cup \{(\mathbf{S}MNP, MP(NP)) : \\
&\qquad M, N, P \in \mathrm{CL}\}
\end{aligned}
$$
로 둔다. 관계 $\operatorname{Clo}_{R_{\mathrm{CL}}}(B_{\mathrm{w}})$를 $\to_{\mathrm{w}}$로 쓰고, $M \to_{\mathrm{w}} M'$이면 $M$이 $M'$으로 **약한 축약**(weak reduction)의 한 걸음에 간다고 한다. 이것은 $B_{\mathrm{w}}$를 포함하고 적용에 맞는 가장 작은 관계이다. [[confluence-of-a-relation|합류하는 관계]]의 $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$를 $\to_{\mathrm{w}}$에 대해 정한 것을 $\to_{\mathrm{w}}^n$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$로 쓴다. $M =_{\mathrm{w}} N$이면 $M$과 $N$이 **약한 동치**(weakly equivalent)라고 한다. 정규형은 $\to_{\mathrm{w}}$에 대한 것이다.

**막힌 쌍.** $\mathrm{CL}$의 원자 항 $a$와 수 $k$의 쌍 $(a, k)$가 **막혀 있다**는 것은 $a$가 변수이거나, $a = \mathbf{K}$이고 $k \le 1$이거나, $a = \mathbf{S}$이고 $k \le 2$라는 것이다.

다음이 성립한다. $M$, $N$, $P$와 여기에 프라임이나 첨자를 붙인 것은 조합항이고 $n$, $k$는 수이다.

1. (조합항에 대한 귀납) $v_n$, $\mathbf{S}$, $\mathbf{K}$는 조합항이다. 람다 항 $L$, $L'$의 적용 $LL'$이 조합항인 것은 정확히 $L$과 $L'$이 둘 다 조합항일 때이다. 추상화는 조합항이 아니다. $T \subseteq \mathrm{CL}$이 $\mathbf{S}$, $\mathbf{K}$와 변수를 모두 원소로 갖고, $M, N \in T$이면 $MN \in T$이면, $T = \mathrm{CL}$이다. 모든 조합항은 $\mathrm{CL}$의 원자 항 $a$와 조합항 $N_1, \dots, N_k$로 $aN_1 \cdots N_k$의 꼴($k \ge 0$)로 쓰이고, 그런 $a$, $k$, $N_1, \dots, N_k$는 한 가지뿐이다.
2. (조합항 위의 재귀) $Y$가 집합이고 $h : \mathbb{Z}_{\ge 0} \to Y$와 $G : (\mathrm{CL} \times Y) \times (\mathrm{CL} \times Y) \to Y$가 함수이며 $p, q \in Y$이면, 함수 $F : \mathrm{CL} \to Y$로서 모든 수 $n$과 조합항 $M$, $N$에서
   $$
   \begin{gathered}
   F(v_n) = h(n), \\
   F(\mathbf{S}) = p, \quad F(\mathbf{K}) = q, \\
   F(MN) = G(r, r'), \\
   r = (M, F(M)), \\
   r' = (N, F(N))
   \end{gathered}
   $$
   인 것이 정확히 하나 있다.
3. (대입) 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m)$이 조합항이면 $\operatorname{sub}_\sigma(M)$은 조합항이다. 특히 $\operatorname{ren}_\xi(M)$과 $M[N/x]$는 조합항이다.
4. (한 걸음의 꼴) 원자 항에서 나가는 걸음은 없다. $MN \to_{\mathrm{w}} P$인 것은 정확히 다음 가운데 적어도 하나가 성립할 때이다.
   - (i) $P = M'N$이고 $M \to_{\mathrm{w}} M'$인 $M'$이 있다.
   - (ii) $P = MN'$이고 $N \to_{\mathrm{w}} N'$인 $N'$이 있다.
   - (iii) $M = \mathbf{K}P$이다.
   - (iv) $M = \mathbf{S}AB$이고 $P = AN(BN)$인 조합항 $A$, $B$가 있다.
5. (여러 걸음과 약한 동치) $M \twoheadrightarrow_{\mathrm{w}} M'$이고 $N \twoheadrightarrow_{\mathrm{w}} N'$이면 $MN \twoheadrightarrow_{\mathrm{w}} M'N'$이다. $M =_{\mathrm{w}} M'$이고 $N =_{\mathrm{w}} N'$이면 $MN =_{\mathrm{w}} M'N'$이다. $=_{\mathrm{w}}$는 $B_{\mathrm{w}}$를 포함하고 적용에 맞는 [[equivalence-relation|동치관계]] 가운데 가장 작은 것이다.
6. (대입과 축약) 대입 $\sigma$, $\sigma'$의 값이 모두 조합항이라 하자.
   - (i) $M \to_{\mathrm{w}} M'$이면 $\operatorname{sub}_\sigma(M) \to_{\mathrm{w}} \operatorname{sub}_\sigma(M')$이고 $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$이다. $M \twoheadrightarrow_{\mathrm{w}} M'$이면 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_\sigma(M')$이고, $M =_{\mathrm{w}} M'$이면 $\operatorname{sub}_\sigma(M) =_{\mathrm{w}} \operatorname{sub}_\sigma(M')$이다.
   - (ii) 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m) \twoheadrightarrow_{\mathrm{w}} \sigma'(m)$이면 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma'}(M)$이다. $\twoheadrightarrow_{\mathrm{w}}$를 모두 $=_{\mathrm{w}}$로 바꾸어도 성립한다.
7. (막힌 머리) $(a, k)$가 막혀 있다고 하자. $aN_1 \cdots N_k \to_{\mathrm{w}} P$인 것은 정확히 어떤 $i$에서 $N_i \to_{\mathrm{w}} N_i'$이고 $P$가 $N_i$를 $N_i'$으로 바꾼 $aN_1 \cdots N_i' \cdots N_k$일 때이다. $aN_1 \cdots N_k \twoheadrightarrow_{\mathrm{w}} P$인 것은 정확히 $P = aN_1' \cdots N_k'$이고 모든 $i$에서 $N_i \twoheadrightarrow_{\mathrm{w}} N_i'$인 $N_1', \dots, N_k'$이 있을 때이다.
8. (정규형의 꼴) (1)의 꼴로 쓴 조합항 $aN_1 \cdots N_k$가 정규형인 것은 정확히 $(a, k)$가 막혀 있고 $N_1, \dots, N_k$가 모두 정규형일 때이다.
9. (항등) $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$로 둔다. $\mathbf{I}$는 정규형인 닫힌 조합항이고, 모든 조합항 $M$에서
   $$\mathbf{I}M \to_{\mathrm{w}} \mathbf{K}M(\mathbf{K}M) \to_{\mathrm{w}} M$$
   이다.
:::

:::english
Numbers, the symbol $\lambda$, variables $v_n$, constants $\mathsf{c}_n$, atomic terms, lambda terms and their set $\Lambda$, heads and arguments, and $MN_1 \cdots N_k$ are as in "lambda term". $\operatorname{ren}_\xi$ and $\operatorname{sub}_\sigma$ are as in "renaming and simultaneous substitution", $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term", $M[N/x]$ is as in "named abstraction", and rules and closures are as in "closure under rules".

**Combinatory terms.** Put $\mathbf{S} = \mathsf{c}_0$ and $\mathbf{K} = \mathsf{c}_1$. A **combinatory term** is a lambda term in which the symbol $\lambda$ does not occur and in which no constant other than $\mathbf{S}$ and $\mathbf{K}$ occurs; the set of all of them is written $\mathrm{CL}$. Since combinatory terms are lambda terms, free variables, closed terms and substitution are those of lambda terms. The bold letters $\mathbf{S}$, $\mathbf{K}$ are constants, while $\mathsf{S}$, $\mathsf{K}$ of "named abstraction" are abstractions, so they are different terms.

**Weak reduction.** A relation $T$ on $\mathrm{CL}$ is **compatible with application** if $M \mathrel{T} M'$ implies $MN \mathrel{T} M'N$ and $NM \mathrel{T} NM'$ for every combinatory term $N$. Let $R_{\mathrm{CL}}$ be the set of all rules on $\mathrm{CL} \times \mathrm{CL}$ with the single premise $(M, M')$ and conclusion $(MN, M'N)$ or $(NM, NM')$, and put
$$
\begin{aligned}
B_{\mathrm{w}} = {} &\{(\mathbf{K}MN, M) : M, N \in \mathrm{CL}\} \\
&\cup \{(\mathbf{S}MNP, MP(NP)) : \\
&\qquad M, N, P \in \mathrm{CL}\}.
\end{aligned}
$$
The relation $\operatorname{Clo}_{R_{\mathrm{CL}}}(B_{\mathrm{w}})$ is written $\to_{\mathrm{w}}$, and if $M \to_{\mathrm{w}} M'$ we say that $M$ goes to $M'$ in one step of **weak reduction**. It is the smallest relation that contains $B_{\mathrm{w}}$ and is compatible with application. The relations $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$ of "confluent relation" formed from $\to_{\mathrm{w}}$ are written $\to_{\mathrm{w}}^n$, $\twoheadrightarrow_{\mathrm{w}}$, $=_{\mathrm{w}}$. If $M =_{\mathrm{w}} N$, then $M$ and $N$ are **weakly equivalent**. Normal forms are with respect to $\to_{\mathrm{w}}$.

**Stuck pairs.** A pair $(a, k)$ of an atomic term $a$ in $\mathrm{CL}$ and a number $k$ is **stuck** if $a$ is a variable, or $a = \mathbf{K}$ and $k \le 1$, or $a = \mathbf{S}$ and $k \le 2$.

The following hold. $M$, $N$, $P$, with or without primes and subscripts, are combinatory terms, and $n$, $k$ are numbers.

1. (Induction on combinatory terms) $v_n$, $\mathbf{S}$, $\mathbf{K}$ are combinatory terms. For lambda terms $L$, $L'$, the application $LL'$ is a combinatory term exactly when both $L$ and $L'$ are. An abstraction is not a combinatory term. If $T \subseteq \mathrm{CL}$ contains $\mathbf{S}$, $\mathbf{K}$ and all variables, and $M, N \in T$ implies $MN \in T$, then $T = \mathrm{CL}$. Every combinatory term is of the form $aN_1 \cdots N_k$ ($k \ge 0$) with an atomic term $a$ in $\mathrm{CL}$ and combinatory terms $N_1, \dots, N_k$, and $a$, $k$, $N_1, \dots, N_k$ are unique.
2. (Recursion on combinatory terms) If $Y$ is a set, $h : \mathbb{Z}_{\ge 0} \to Y$ and $G : (\mathrm{CL} \times Y) \times (\mathrm{CL} \times Y) \to Y$ are functions and $p, q \in Y$, then there is exactly one function $F : \mathrm{CL} \to Y$ such that, for all numbers $n$ and combinatory terms $M$, $N$,
   $$
   \begin{gathered}
   F(v_n) = h(n), \\
   F(\mathbf{S}) = p, \quad F(\mathbf{K}) = q, \\
   F(MN) = G(r, r'), \\
   r = (M, F(M)), \\
   r' = (N, F(N)).
   \end{gathered}
   $$
3. (Substitution) If $\sigma(m)$ is a combinatory term for every $m \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M)$ is a combinatory term. In particular $\operatorname{ren}_\xi(M)$ and $M[N/x]$ are combinatory terms.
4. (Shape of a step) No step leaves an atomic term. $MN \to_{\mathrm{w}} P$ exactly when at least one of the following holds.
   - (i) $P = M'N$ for some $M'$ with $M \to_{\mathrm{w}} M'$.
   - (ii) $P = MN'$ for some $N'$ with $N \to_{\mathrm{w}} N'$.
   - (iii) $M = \mathbf{K}P$.
   - (iv) $M = \mathbf{S}AB$ and $P = AN(BN)$ for some combinatory terms $A$, $B$.
5. (Many steps and weak equivalence) If $M \twoheadrightarrow_{\mathrm{w}} M'$ and $N \twoheadrightarrow_{\mathrm{w}} N'$, then $MN \twoheadrightarrow_{\mathrm{w}} M'N'$. If $M =_{\mathrm{w}} M'$ and $N =_{\mathrm{w}} N'$, then $MN =_{\mathrm{w}} M'N'$. The relation $=_{\mathrm{w}}$ is the smallest equivalence relation that contains $B_{\mathrm{w}}$ and is compatible with application.
6. (Substitution and reduction) Let all values of the substitutions $\sigma$, $\sigma'$ be combinatory terms.
   - (i) If $M \to_{\mathrm{w}} M'$, then $\operatorname{sub}_\sigma(M) \to_{\mathrm{w}} \operatorname{sub}_\sigma(M')$ and $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$. If $M \twoheadrightarrow_{\mathrm{w}} M'$, then $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_\sigma(M')$, and if $M =_{\mathrm{w}} M'$, then $\operatorname{sub}_\sigma(M) =_{\mathrm{w}} \operatorname{sub}_\sigma(M')$.
   - (ii) If $\sigma(m) \twoheadrightarrow_{\mathrm{w}} \sigma'(m)$ for every $m \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) \twoheadrightarrow_{\mathrm{w}} \operatorname{sub}_{\sigma'}(M)$. This also holds with $\twoheadrightarrow_{\mathrm{w}}$ replaced by $=_{\mathrm{w}}$ throughout.
7. (Stuck heads) Let $(a, k)$ be stuck. Then $aN_1 \cdots N_k \to_{\mathrm{w}} P$ exactly when, for some $i$, $N_i \to_{\mathrm{w}} N_i'$ and $P$ is $aN_1 \cdots N_i' \cdots N_k$, obtained by replacing $N_i$ with $N_i'$. And $aN_1 \cdots N_k \twoheadrightarrow_{\mathrm{w}} P$ exactly when $P = aN_1' \cdots N_k'$ for some $N_1', \dots, N_k'$ with $N_i \twoheadrightarrow_{\mathrm{w}} N_i'$ for all $i$.
8. (Shape of normal forms) A combinatory term $aN_1 \cdots N_k$ written as in (1) is a normal form exactly when $(a, k)$ is stuck and $N_1, \dots, N_k$ are all normal forms.
9. (Identity) Put $\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$. Then $\mathbf{I}$ is a closed combinatory term in normal form, and for every combinatory term $M$
   $$\mathbf{I}M \to_{\mathrm{w}} \mathbf{K}M(\mathbf{K}M) \to_{\mathrm{w}} M.$$
:::

## 직관

람다 계산에서 까다로운 것은 늘 $\lambda$였습니다. 묶인 변수가 있어서 대입할 때 번호를 밀어 올리거나 새 이름을 찾아야 했습니다. 조합 논리는 $\lambda$를 아예 없앱니다. 남는 것은 변수와 적용, 그리고 할 일이 정해진 부품 두 개입니다. $\mathbf{K}$는 인수 둘을 받아 뒤의 것을 버리고, $\mathbf{S}$는 인수 셋을 받아 마지막 것을 앞의 둘에 나누어 줍니다.

부품은 인수를 다 받아야 움직입니다. 조립 설명서에 "나사 셋을 넣고 돌린다"고 적힌 공구와 같습니다. 나사가 둘뿐이면 공구는 가만히 있고, 넣어 둔 나사 안에서 따로 할 일이 있을 때만 무언가 바뀝니다. 막힌 쌍이 바로 인수가 모자란 머리이고, (7)이 가만히 있다는 말입니다.

묶인 변수가 없으므로 $M[N/x]$는 $M$의 기호열에서 $x$ 자리마다 $N$을 써넣은 것입니다. 붙잡힐 걱정이 없습니다. 그래서 (6)의 증명은 베타 축약에서보다 짧습니다.

$\mathbf{I}$는 새 상수로 두지 않아도 됩니다. $\mathbf{S}\mathbf{K}\mathbf{K}M$에서 $\mathbf{S}$가 $M$을 두 $\mathbf{K}$에 나누어 주면, 앞의 $\mathbf{K}$가 $M$을 남기고 뒤의 것을 버립니다.

## 성질의 증명

:::idea
람다 항에서 이미 증명한 사실을 $\lambda$가 없는 항에 옮깁니다. 한 걸음에 관한 주장은 $B_{\mathrm{w}}$의 두 종류의 쌍에서 확인하고, 주장이 적용에 맞는 관계인지 봅니다.
:::

:::hint
(7)은 $k$에 대한 귀납법입니다. 인수를 하나 더 준 $QN$에서 새로 일어날 수 있는 걸음은 (4)의 (iii)과 (iv)뿐이니, 그때 $Q$의 머리와 인수의 개수가 무엇이어야 하는지 보세요.
:::

:::proof
람다 항의 진술을 "항의 (7)", 이름 바꾸기와 동시 대입의 진술을 "대입의 (5)", 합류하는 관계의 진술을 "관계의 (5)", 닫힌 가장 작은 부분집합의 진술을 "닫힘의 (5)"처럼 인용한다. 관계가 적용에 맞는다는 것은 $R_{\mathrm{CL}}$에 대해 닫혀 있다는 것이므로, $\to_{\mathrm{w}}$가 $B_{\mathrm{w}}$를 포함하고 적용에 맞는 가장 작은 관계라는 것은 닫힘의 (1)–(3)이다.

**(1)** $LL' = @LL'$에 나오는 기호는 $@$와 $L$이나 $L'$에 나오는 기호이므로 둘째 문장이 성립하고, 첫째와 셋째 문장은 정의이다. $T$에 대한 주장은 람다 항의 집합 $\{L \in \Lambda : L \in \mathrm{CL}\text{이면 } L \in T\}$에 항의 (1)을 쓰면 된다. $\mathbf{S}$, $\mathbf{K}$가 아닌 상수와 추상화는 조합항이 아니므로 이 집합의 원소이고, $LL'$이 조합항이면 $L$과 $L'$이 조합항이어서 $T$에 들고 $LL' \in T$이다. 마지막 문장은 항의 (7)에서 나온다. 조합항 $M$의 머리와 인수는 둘째 문장에 의해 모두 조합항이고, 머리는 적용도 추상화도 아니므로 항의 (2)에 의해 원자 항이다. 거꾸로 원자 항은 적용이 아니므로 그런 꼴은 하나뿐이다.

**(2)** 항의 (3)을 쓴다. 상수에서의 값은 $h'(0) = p$, $h'(1) = q$, $n \ge 2$이면 $h'(n) = p$로 두고, 추상화에서의 값은 늘 $p$로 둔다. 적용에서의 값은 두 항이 모두 조합항이면 $G$의 값으로, 아니면 $p$로 둔다. 얻은 함수를 $\mathrm{CL}$로 제한한 것이 $F$이다. 두 함수가 등식을 만족하면 두 값이 같은 조합항의 집합에 (1)을 써서 둘은 같다.

**(3)** $M$에 대한 귀납법((1))이다. $M = v_m$이면 $\operatorname{sub}_\sigma(M) = \sigma(m)$이고, $\mathbf{S}$와 $\mathbf{K}$는 그대로이며, $M = PQ$이면 $\operatorname{sub}_\sigma(M) = \operatorname{sub}_\sigma(P)\operatorname{sub}_\sigma(Q)$이다. $M[N/x]$의 대입의 값은 $N$과 변수뿐이다. $\operatorname{ren}_\xi$도 같은 귀납법이고 변수의 값은 변수이다.

**(4)** 오른쪽이 성립하면 왼쪽이 성립한다는 것은 닫힘의 (1)과 (2)이다. 거꾸로 $Q \to_{\mathrm{w}} P$이면 닫힘의 (5)에 의해 $(Q, P)$는 $B_{\mathrm{w}}$의 원소이거나, 전제가 $\to_{\mathrm{w}}$에 드는 $R_{\mathrm{CL}}$의 규칙의 결론이다. 어느 경우나 $Q$는 적용이므로 원자 항에서 나가는 걸음은 없다. $Q = MN$이면 항의 (2)에 의해 성분이 하나로 정해지고, $\mathbf{K}M_1N_1 = MN$이면 $M = \mathbf{K}M_1$이고 $P = M_1$이며, $\mathbf{S}ABC = MN$이면 $M = \mathbf{S}AB$, $C = N$이다.

**(5)** $M$을 $MN$으로, $N$을 $M'N$으로 보내는 함수에 관계의 (5)를 쓰면 $MN \twoheadrightarrow_{\mathrm{w}} M'N \twoheadrightarrow_{\mathrm{w}} M'N'$이고, $=_{\mathrm{w}}$도 같다. $=_{\mathrm{w}}$는 관계의 (3)에 의해 $\to_{\mathrm{w}}$를, 따라서 $B_{\mathrm{w}}$를 포함하는 동치관계이다. $E$가 $B_{\mathrm{w}}$를 포함하고 적용에 맞는 동치관계이면 $\to_{\mathrm{w}}$를 포함하고, 관계의 (3)에 의해 $=_{\mathrm{w}}$를 포함한다.

**(6)** (i) "$\operatorname{sub}_\sigma(M) \to_{\mathrm{w}} \operatorname{sub}_\sigma(M')$이고 $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$이다"라는 $\mathrm{CL}$ 위의 관계를 $T$라 하자. (3)에 의해 $\operatorname{sub}_\sigma$의 값은 조합항이다. $\operatorname{sub}_\sigma(\mathbf{K}MN) = \mathbf{K}\operatorname{sub}_\sigma(M)\operatorname{sub}_\sigma(N) \to_{\mathrm{w}} \operatorname{sub}_\sigma(M)$이고
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\mathbf{S}MNP) \\
&\quad = \mathbf{S}\operatorname{sub}_\sigma(M)\operatorname{sub}_\sigma(N)\operatorname{sub}_\sigma(P) \\
&\quad \to_{\mathrm{w}} \operatorname{sub}_\sigma(MP(NP))
\end{aligned}
$$
이다. 적용의 자유 변수는 두 성분의 자유 변수의 합집합이므로 $T$는 $B_{\mathrm{w}}$를 포함하고 적용에 맞는다. 따라서 $T$는 $\to_{\mathrm{w}}$를 포함한다. 나머지는 관계의 (5)이다.

(ii) $M$에 대한 귀납법이다. 변수이면 가정이고 $\mathbf{S}$, $\mathbf{K}$이면 두 변이 같으며 적용이면 귀납 가정과 (5)이다.

**(7)** 오른쪽이 성립하면 (5)와, $\to_{\mathrm{w}}$가 적용에 맞는다는 것에서 왼쪽이 나온다. 첫 문장의 거꾸로를 $k$에 대한 귀납법으로 보인다. $k = 0$이면 원자 항에서 나가는 걸음이 없다. $(a, k + 1)$이 막혀 있으면 $(a, k)$도 막혀 있다. $Q = aN_1 \cdots N_k$라 하고 $QN_{k+1} \to_{\mathrm{w}} P$를 (4)로 읽는다. (iii)이면 $Q = \mathbf{K}P$이므로 (1)의 유일성에 의해 $a = \mathbf{K}$, $k = 1$인데 $(\mathbf{K}, 2)$는 막혀 있지 않다. (iv)이면 $Q = \mathbf{S}AB$이므로 $a = \mathbf{S}$, $k = 2$인데 $(\mathbf{S}, 3)$은 막혀 있지 않다. 남은 (i)에는 귀납 가정을 쓰고 (ii)는 $i = k + 1$인 경우이다. 둘째 문장은 걸음의 수에 대한 귀납법으로 첫 문장에서 나온다.

**(8)** $(a, k)$가 막혀 있으면 (7)에 의해 걸음이 있는 것은 정확히 어떤 $N_i$에서 나가는 걸음이 있을 때이다. 막혀 있지 않으면 $a = \mathbf{K}$이고 $k \ge 2$이거나 $a = \mathbf{S}$이고 $k \ge 3$이다. $\mathbf{K}N_1N_2$나 $\mathbf{S}N_1N_2N_3$에서 걸음이 나가고, $\to_{\mathrm{w}}$가 적용에 맞으므로 여기에 나머지 인수를 차례로 준 항에서도 나간다.

**(9)** $(\mathbf{S}, 2)$와 $(\mathbf{K}, 0)$이 막혀 있으므로 (8)에 의해 $\mathbf{K}$와 $\mathbf{I}$는 정규형이다. 변수가 나오지 않으므로 $\mathbf{I}$는 닫힌 항이다. $\mathbf{S}\mathbf{K}\mathbf{K}M \to_{\mathrm{w}} \mathbf{K}M(\mathbf{K}M)$이고, 이것은 $\mathbf{K}MN$에서 $N = \mathbf{K}M$인 경우이므로 $M$으로 간다.
:::

## 예시와 반례

:::example[두 인수의 순서를 바꾸는 조합항]
$C = \mathbf{S}(\mathbf{K}(\mathbf{S}\mathbf{I}))\mathbf{K}$로 두고 $CMN$을 줄여 봅시다.
$$
\begin{aligned}
CMN &\to_{\mathrm{w}} \mathbf{K}(\mathbf{S}\mathbf{I})M(\mathbf{K}M)N \\
&\to_{\mathrm{w}} \mathbf{S}\mathbf{I}(\mathbf{K}M)N \\
&\to_{\mathrm{w}} \mathbf{I}N(\mathbf{K}MN) \\
&\twoheadrightarrow_{\mathrm{w}} N(\mathbf{K}MN) \\
&\to_{\mathrm{w}} NM
\end{aligned}
$$
변수를 묶는 기호 없이 "$x$와 $y$를 받아 $yx$를 내놓는" 항을 얻었습니다.
:::

:::example[제자리로 돌아오는 조합항]
$W = \mathbf{S}\mathbf{I}\mathbf{I}$로 두면 $WM \to_{\mathrm{w}} \mathbf{I}M(\mathbf{I}M) \twoheadrightarrow_{\mathrm{w}} MM$입니다. $M = W$를 넣으면 $WW \twoheadrightarrow_{\mathrm{w}} WW$이고, 이 길에는 걸음이 하나 이상 있습니다. 줄이기를 되풀이해도 끝나지 않는 길이 조합 논리에도 있습니다.
:::

:::counterexample[𝐒𝐊 는 두 인수를 받아야 𝐊𝐈 와 같은 일을 한다]
$\mathbf{S}\mathbf{K}MN \to_{\mathrm{w}} \mathbf{K}N(MN) \to_{\mathrm{w}} N$이고 $\mathbf{K}\mathbf{I}MN \to_{\mathrm{w}} \mathbf{I}N \twoheadrightarrow_{\mathrm{w}} N$입니다. 두 인수를 주면 결과가 언제나 같지만, $\mathbf{S}\mathbf{K}$와 $\mathbf{K}\mathbf{I}$는 (8)에 의해 둘 다 정규형이고 서로 다른 항입니다. 인수가 모자란 항은 약한 축약으로 더 풀어 볼 수 없습니다.
:::

## 확인 질문

:::check[$\mathbf{S}(\mathbf{K}v_0)(\mathbf{I}v_1)$은 정규형인가?]
아닙니다. $(\mathbf{S}, 2)$는 막혀 있지만 둘째 인수 $\mathbf{I}v_1 = \mathbf{S}\mathbf{K}\mathbf{K}v_1$은 머리 $\mathbf{S}$에 인수가 셋이라 정규형이 아닙니다. $\mathbf{I}v_1 \twoheadrightarrow_{\mathrm{w}} v_1$이므로 전체는 정규형 $\mathbf{S}(\mathbf{K}v_0)v_1$로 갑니다.
:::

:::check[$M[N/x]$에 정규형이 아닌 부분이 생기면 $M$이나 $N$이 정규형이 아닌가?]
그렇지 않습니다. $M = xv_1v_2$와 $N = \mathbf{K}$는 정규형이지만, $x$가 $v_1$, $v_2$와 다르면 $M[N/x] = \mathbf{K}v_1v_2$는 $v_1$로 갑니다. 변수가 머리일 때는 인수가 몇 개든 막혀 있지만, 그 변수에 $\mathbf{K}$를 넣으면 인수가 다 찬 머리가 됩니다.
:::
