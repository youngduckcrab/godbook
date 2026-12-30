---
title: 베타 축약
title_en: Beta Reduction
aliases: [람다 항의 베타 축약, 베타 동치, 베타 레덱스, 적용과 추상화에 맞는 관계, beta reduction, beta equivalence, beta redex, compatible relation]
kind: definition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항 안의 (λM)N 꼴 한 곳을 M 의 0번 변수에 N 을 넣은 M[N] 으로 바꾸는 것이 베타 축약의 한 걸음이다. 한 걸음이 어떤 꼴인지, 여러 걸음과 베타 동치가 적용과 추상화와 대입에 맞는다는 것, 한 걸음에 나오는 항이 유한 개라는 것을 보인다. 인수를 여러 개 받는 항의 축약과 끝나지 않는 항 Ω 도 여기서 계산한다.
requires: [confluence-of-a-relation, lambda-term, renaming-and-simultaneous-substitution, composition-of-substitutions, free-variables-of-a-lambda-term, named-abstraction, closure-under-operations, relation, equivalence-relation, finite-set, image-of-finite-set, disjoint-union-count, mathematical-induction]
sources:
  - ref: selinger-lambda-calculus
    loc: "2.4절 Introduction to β-reduction, p.17–18; 2.5절 Formal definitions of β-reduction and β-equivalence, p.18"
    checked: original
    note: "출처는 규칙 (β), (cong1), (cong2), (ξ)로 닫힌 가장 작은 관계로 한 걸음을 정하고, 여러 걸음과 베타 동치를 그것을 포함하는 가장 작은 반사적·추이적 관계와 동치관계로 정한다. 이 항목은 이름 있는 항의 M[N/x] 대신 드브라윈 항의 M[N] 을 쓰고, 출처의 꼴은 (8)이다. 'Ω 에서 나가는 걸음'의 항은 출처 p.18 에도 정규형에 닿지 않는 항의 예로 나온다. 예시 '두 순서로 줄이기' 는 출처가 한 항을 두 순서로 줄여 보이는 예(p.17)와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "β-reduction 절, Definition defn:betacontr, defn:betared, 예의 목록, β-equivalence 의 Definition, content/lambda-calculus/syntax/beta.tex:17–25, 32–36, 53–82, 100–112; α-Conversion 절, compatible 의 Definition, content/lambda-calculus/syntax/alpha.tex:29–37"
    checked: original
    note: "출처는 적용과 추상화에 맞는 관계를 compatible relation 이라 부르고, 베타 동치를 일곱 규칙으로 닫힌 관계로 정한다. (2)의 마지막 문장이 그 정의와 이 항목의 정의가 같다는 것이다. 'Ω 에서 나가는 걸음'의 두 항은 출처의 셋째 예, 둘째 예와 같다. 예시 '두 순서로 줄이기' 는 출처의 넷째 예와 같은 발상이다."
  - ref: plfa
    loc: "Confluence 장, Introduction 절, src/plfa/part2/Confluence.lagda.md:40–48"
    checked: original
    note: "출처는 (λx. x x)((λx. x) a) 로 베타 축약에 다이아몬드 성질이 없음을 보인다. 반례 '한 걸음씩으로는 다시 만나지 못하는 갈림'은 같은 결론을 인수가 버려지는 항으로 보인 것이다. 반례 '인수가 한 걸음 줄어도 넣은 결과는 여러 걸음이 필요하다' 는 출처의 이 예와 같은 발상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 경계 경우에 거짓이던 직관과 반례의 제목, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
수, 변수 $v_n$, 상수 $\mathsf{c}_n$, 원자 항, [[lambda-term|람다 항]]과 그 집합 $\Lambda$, $M N_1 \cdots N_k$, 순수한 항은 람다 항 항목의 것이고, $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것, $\operatorname{FV}$와 닫힌 항은 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 것, $\lambda x.M$, $M[N/x]$, $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$는 [[named-abstraction|이름 있는 추상화]]의 것이다. 규칙과 닫힘 $\operatorname{Clo}_R(B)$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. $M$, $N$, $P$, $L$은 항이다.

**적용과 추상화에 맞는 관계.** $\Lambda$ 위의 [[relation|관계]] $S$가 **적용과 추상화에 맞는다**(compatible)는 것은 $M \mathrel{S} M'$일 때마다 모든 항 $N$에서
$$
\begin{gathered}
MN \mathrel{S} M'N, \quad NM \mathrel{S} NM', \\
\lambda M \mathrel{S} \lambda M'
\end{gathered}
$$
이라는 것이다. $\Lambda \times \Lambda$ 위의 규칙 가운데 전제가 $(M, M')$ 하나이고 결론이 $(MN, M'N)$, $(NM, NM')$, $(\lambda M, \lambda M')$ 가운데 하나인 것 전체의 집합을 $R_\Lambda$라 하자. $S$가 적용과 추상화에 맞는 것은 정확히 $S$가 $R_\Lambda$에 대해 닫혀 있을 때이다. 따라서 $B \subseteq \Lambda \times \Lambda$이면 $\operatorname{Clo}_{R_\Lambda}(B)$는 $B$를 포함하고 적용과 추상화에 맞는 관계 가운데 가장 작은 것이다.

**베타 축약.** $(\lambda M)N$ 꼴의 항을 **베타 레덱스**(beta redex)라 한다.
$$B_\beta = \{((\lambda M)N, M[N]) : M, N \in \Lambda\}$$
로 두고 관계 $\operatorname{Clo}_{R_\Lambda}(B_\beta)$를 $\to_\beta$로 쓴다. $M \to_\beta M'$이면 $M$이 $M'$으로 **베타 축약의 한 걸음**에 간다고 한다. [[confluence-of-a-relation|합류하는 관계]]의 $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$를 $\to_\beta$에 대해 정한 것을 $\to_\beta^n$, $\twoheadrightarrow_\beta$, $=_\beta$로 쓴다. $M \twoheadrightarrow_\beta M'$이면 $M$이 $M'$으로 **베타 축약된다**고 하고, $M =_\beta M'$이면 $M$과 $M'$이 **베타 동치**(beta equivalent)라고 한다.

다음이 성립한다. $n$, $k$는 수이다.

1. (한 걸음의 꼴) 변수와 상수에서 나가는 걸음은 없다. $\lambda M \to_\beta P$인 것은 정확히 $P = \lambda M'$이고 $M \to_\beta M'$인 $M'$이 있을 때이다. $MN \to_\beta P$인 것은 정확히 다음 가운데 적어도 하나가 성립할 때이다.
   - (i) $P = M'N$이고 $M \to_\beta M'$인 $M'$이 있다.
   - (ii) $P = MN'$이고 $N \to_\beta N'$인 $N'$이 있다.
   - (iii) $M = \lambda L$이고 $P = L[N]$인 $L$이 있다.
2. (여러 걸음과 베타 동치) $M \twoheadrightarrow_\beta M'$이고 $N \twoheadrightarrow_\beta N'$이면 $MN \twoheadrightarrow_\beta M'N'$이고 $\lambda M \twoheadrightarrow_\beta \lambda M'$이다. $\twoheadrightarrow_\beta$를 모두 $=_\beta$로 바꾸어도 성립한다. $=_\beta$는 $B_\beta$를 포함하고 적용과 추상화에 맞는 [[equivalence-relation|동치관계]] 가운데 가장 작은 것이다.
3. (바뀌지 않는 머리) $\lambda M \to_\beta^n P$인 것은 정확히 $P = \lambda M'$이고 $M \to_\beta^n M'$인 $M'$이 있을 때이다. $a$가 원자 항이면, $aN_1 \cdots N_k \to_\beta P$인 것은 정확히 어떤 $i$에서 $N_i \to_\beta N_i'$이고 $P$가 $N_i$를 $N_i'$으로 바꾼 $aN_1 \cdots N_i' \cdots N_k$일 때이다. $aN_1 \cdots N_k \twoheadrightarrow_\beta P$인 것은 정확히 $P = aN_1' \cdots N_k'$이고 모든 $i$에서 $N_i \twoheadrightarrow_\beta N_i'$인 $N_1', \dots, N_k'$이 있을 때이다.
4. (대입) $\sigma$, $\sigma'$은 대입이다.
   - (i) $M \to_\beta M'$이면 $\operatorname{sub}_\sigma(M) \to_\beta \operatorname{sub}_\sigma(M')$이고 $\operatorname{ren}_\xi(M) \to_\beta \operatorname{ren}_\xi(M')$이다.
   - (ii) 모든 $m \in \operatorname{FV}(M)$에서 $\sigma(m) \twoheadrightarrow_\beta \sigma'(m)$이면 $\operatorname{sub}_\sigma(M) \twoheadrightarrow_\beta \operatorname{sub}_{\sigma'}(M)$이다.
   - (iii) $M \twoheadrightarrow_\beta M'$이고 $N \twoheadrightarrow_\beta N'$이면 $M[N] \twoheadrightarrow_\beta M'[N']$이고, 모든 변수 $x$에서 $M[N/x] \twoheadrightarrow_\beta M'[N'/x]$이다.
   - (iv) (ii)와 (iii)은 $\twoheadrightarrow_\beta$를 모두 $=_\beta$로 바꾸어도 성립한다. $M =_\beta M'$이면 $\operatorname{sub}_\sigma(M) =_\beta \operatorname{sub}_\sigma(M')$이다.
5. (이름 바꾸기 되읽기) $\operatorname{ren}_\xi(M) \to_\beta^n P$인 것은 정확히 $P = \operatorname{ren}_\xi(M')$이고 $M \to_\beta^n M'$인 $M'$이 있을 때이다.
6. (자유 변수와 상수) $M \twoheadrightarrow_\beta M'$이면 $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$이고, $M'$에 나오는 상수의 기호는 모두 $M$에 나온다. 특히 $M$이 닫힌 항이면 $M'$도 닫힌 항이고, $M$이 순수한 항이면 $M'$도 순수한 항이다.
7. (유한 개) $M \to_\beta P$인 항 $P$ 전체의 집합은 [[finite-set|유한집합]]이다.
8. (이름을 쓴 꼴) $x$가 변수이면 $(\lambda x.M)N \to_\beta M[N/x]$이다. $\lambda x.M \to_\beta^n P$인 것은 정확히 $P = \lambda x.M'$이고 $M \to_\beta^n M'$인 $M'$이 있을 때이다. $M =_\beta M'$이면 $\lambda x.M =_\beta \lambda x.M'$이다.
9. (인수 여러 개) $k \ge 1$이고 $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$가 서로 다르면
   $$
   \begin{aligned}
   &(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_\beta^k M[N_1/x_1, \dots, N_k/x_k]
   \end{aligned}
   $$
   이다. 더 일반적으로, $\sigma$가 대입이고 $\sigma'$이 $n_i$에서 값이 $N_i$이고 나머지 $m$에서 값이 $\sigma(m)$인 대입이면
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_\beta^k \operatorname{sub}_{\sigma'}(M)
   \end{aligned}
   $$
   이다.
10. (네 닫힌 항) $\mathsf{I}M \to_\beta M$, $\mathsf{K}MN \to_\beta^2 M$, $\mathsf{S}MNP \to_\beta^3 MP(NP)$이다. 닫힌 순수한 항
    $$
    \begin{aligned}
    \boldsymbol{\Omega} &= (\lambda(v_0v_0))(\lambda(v_0v_0)) \\
    &= (\lambda x.xx)(\lambda x.xx)
    \end{aligned}
    $$
    에 대하여 $\boldsymbol{\Omega} \to_\beta P$인 것은 정확히 $P = \boldsymbol{\Omega}$일 때이다.
11. (베타를 포함하는 동치관계) $E$가 $B_\beta$를 포함하고 적용과 추상화에 맞는 동치관계이고 $M \mathrel{E} N$이면, 모든 대입 $\sigma$에서 $\operatorname{sub}_\sigma(M) \mathrel{E} \operatorname{sub}_\sigma(N)$이고 모든 변수 $x$에서 $\lambda x.M \mathrel{E} \lambda x.N$이다.
:::

:::english
Numbers, variables $v_n$, constants $\mathsf{c}_n$, atomic terms, lambda terms and their set $\Lambda$, $M N_1 \cdots N_k$ and pure terms are as in "lambda term"; $\operatorname{ren}_\xi$, $\operatorname{sub}_\sigma$ and $M[N]$ are as in "renaming and simultaneous substitution"; $\operatorname{FV}$ and closed terms are as in "free variables of a lambda term"; $\lambda x.M$, $M[N/x]$, $\mathsf{I}$, $\mathsf{K}$, $\mathsf{S}$ are as in "named abstraction". Rules and the closure $\operatorname{Clo}_R(B)$ are as in "smallest subset closed under rules". $M$, $N$, $P$, $L$ are terms.

**Relations compatible with application and abstraction.** A relation $S$ on $\Lambda$ is **compatible** (with application and abstraction) if, whenever $M \mathrel{S} M'$, for all terms $N$
$$
\begin{gathered}
MN \mathrel{S} M'N, \quad NM \mathrel{S} NM', \\
\lambda M \mathrel{S} \lambda M'.
\end{gathered}
$$
Let $R_\Lambda$ be the set of all rules on $\Lambda \times \Lambda$ with the single premise $(M, M')$ and with conclusion one of $(MN, M'N)$, $(NM, NM')$, $(\lambda M, \lambda M')$. Then $S$ is compatible exactly when $S$ is closed under $R_\Lambda$. Hence, for $B \subseteq \Lambda \times \Lambda$, $\operatorname{Clo}_{R_\Lambda}(B)$ is the smallest compatible relation containing $B$.

**Beta reduction.** A term of the form $(\lambda M)N$ is called a **beta redex**. Put
$$B_\beta = \{((\lambda M)N, M[N]) : M, N \in \Lambda\}$$
and write $\to_\beta$ for the relation $\operatorname{Clo}_{R_\Lambda}(B_\beta)$. If $M \to_\beta M'$, we say that $M$ goes to $M'$ in **one step of beta reduction**. The relations $\to^n$, $\twoheadrightarrow$, $\leftrightarrow^*$ of "confluent relation", formed from $\to_\beta$, are written $\to_\beta^n$, $\twoheadrightarrow_\beta$, $=_\beta$. If $M \twoheadrightarrow_\beta M'$, we say that $M$ **beta reduces** to $M'$; if $M =_\beta M'$, we say that $M$ and $M'$ are **beta equivalent**.

The following hold, where $n$, $k$ are numbers.

1. (Shape of a step) No step leaves a variable or a constant. $\lambda M \to_\beta P$ exactly when there is $M'$ with $P = \lambda M'$ and $M \to_\beta M'$. $MN \to_\beta P$ exactly when at least one of the following holds.
   - (i) There is $M'$ with $P = M'N$ and $M \to_\beta M'$.
   - (ii) There is $N'$ with $P = MN'$ and $N \to_\beta N'$.
   - (iii) There is $L$ with $M = \lambda L$ and $P = L[N]$.
2. (Several steps and beta equivalence) If $M \twoheadrightarrow_\beta M'$ and $N \twoheadrightarrow_\beta N'$, then $MN \twoheadrightarrow_\beta M'N'$ and $\lambda M \twoheadrightarrow_\beta \lambda M'$. The same holds with $=_\beta$ in place of $\twoheadrightarrow_\beta$ throughout. $=_\beta$ is the smallest compatible equivalence relation containing $B_\beta$.
3. (Heads that do not change) $\lambda M \to_\beta^n P$ exactly when there is $M'$ with $P = \lambda M'$ and $M \to_\beta^n M'$. If $a$ is an atomic term, then $aN_1 \cdots N_k \to_\beta P$ exactly when for some $i$ we have $N_i \to_\beta N_i'$ and $P$ is $aN_1 \cdots N_i' \cdots N_k$, with $N_i$ replaced by $N_i'$. $aN_1 \cdots N_k \twoheadrightarrow_\beta P$ exactly when there are $N_1', \dots, N_k'$ with $P = aN_1' \cdots N_k'$ and $N_i \twoheadrightarrow_\beta N_i'$ for all $i$.
4. (Substitution) $\sigma$, $\sigma'$ are substitutions.
   - (i) If $M \to_\beta M'$, then $\operatorname{sub}_\sigma(M) \to_\beta \operatorname{sub}_\sigma(M')$ and $\operatorname{ren}_\xi(M) \to_\beta \operatorname{ren}_\xi(M')$.
   - (ii) If $\sigma(m) \twoheadrightarrow_\beta \sigma'(m)$ for all $m \in \operatorname{FV}(M)$, then $\operatorname{sub}_\sigma(M) \twoheadrightarrow_\beta \operatorname{sub}_{\sigma'}(M)$.
   - (iii) If $M \twoheadrightarrow_\beta M'$ and $N \twoheadrightarrow_\beta N'$, then $M[N] \twoheadrightarrow_\beta M'[N']$, and $M[N/x] \twoheadrightarrow_\beta M'[N'/x]$ for every variable $x$.
   - (iv) (ii) and (iii) also hold with $=_\beta$ in place of $\twoheadrightarrow_\beta$ throughout. If $M =_\beta M'$, then $\operatorname{sub}_\sigma(M) =_\beta \operatorname{sub}_\sigma(M')$.
5. (Reading back a renaming) $\operatorname{ren}_\xi(M) \to_\beta^n P$ exactly when there is $M'$ with $P = \operatorname{ren}_\xi(M')$ and $M \to_\beta^n M'$.
6. (Free variables and constants) If $M \twoheadrightarrow_\beta M'$, then $\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$, and every constant symbol occurring in $M'$ occurs in $M$. In particular, if $M$ is closed, so is $M'$, and if $M$ is pure, so is $M'$.
7. (Finitely many) The set of all terms $P$ with $M \to_\beta P$ is finite.
8. (With names) If $x$ is a variable, then $(\lambda x.M)N \to_\beta M[N/x]$. $\lambda x.M \to_\beta^n P$ exactly when there is $M'$ with $P = \lambda x.M'$ and $M \to_\beta^n M'$. If $M =_\beta M'$, then $\lambda x.M =_\beta \lambda x.M'$.
9. (Several arguments) If $k \ge 1$ and $x_1 = v_{n_1}, \dots, x_k = v_{n_k}$ are pairwise different, then
   $$
   \begin{aligned}
   &(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_\beta^k M[N_1/x_1, \dots, N_k/x_k].
   \end{aligned}
   $$
   More generally, if $\sigma$ is a substitution and $\sigma'$ is the substitution whose value is $N_i$ at $n_i$ and $\sigma(m)$ at the remaining $m$, then
   $$
   \begin{aligned}
   &\operatorname{sub}_\sigma(\lambda x_1 \cdots x_k.M) N_1 \cdots N_k \\
   &\quad \to_\beta^k \operatorname{sub}_{\sigma'}(M).
   \end{aligned}
   $$
10. (Four closed terms) $\mathsf{I}M \to_\beta M$, $\mathsf{K}MN \to_\beta^2 M$, $\mathsf{S}MNP \to_\beta^3 MP(NP)$. For the closed pure term
    $$
    \begin{aligned}
    \boldsymbol{\Omega} &= (\lambda(v_0v_0))(\lambda(v_0v_0)) \\
    &= (\lambda x.xx)(\lambda x.xx)
    \end{aligned}
    $$
    we have $\boldsymbol{\Omega} \to_\beta P$ exactly when $P = \boldsymbol{\Omega}$.
11. (Equivalence relations containing beta) If $E$ is a compatible equivalence relation containing $B_\beta$ and $M \mathrel{E} N$, then $\operatorname{sub}_\sigma(M) \mathrel{E} \operatorname{sub}_\sigma(N)$ for every substitution $\sigma$ and $\lambda x.M \mathrel{E} \lambda x.N$ for every variable $x$.
:::

## 직관

함수 $f(x) = x + 1$에 $3$을 넣으면 $3 + 1$이 됩니다. 이름 $f$를 만들지 않고 적으면 $(\lambda x.\, x + 1)3$이 $3 + 1$로 바뀐 것입니다. 이렇게 함수의 몸통에서 $x$ 자리에 인수를 넣는 일이 베타 축약입니다. 람다 계산에는 덧셈 같은 것이 없고 이 규칙 하나뿐입니다.

항이 길면 넣을 수 있는 곳이 여러 군데 있습니다. 한 걸음은 그 가운데 한 곳만 바꾸는 것입니다. 정의는 이것을 "맨 바깥이 $(\lambda M)N$이면 바꾼다"와 "적용의 왼쪽이나 오른쪽, 추상화의 안쪽을 바꾸어도 된다"로 나누어 말합니다. (1)은 거꾸로, 걸음이 하나 주어졌을 때 어디를 바꾼 것인지를 읽습니다. 뒤의 증명은 거의 모두 (1)로 경우를 나눕니다.

(3)은 머리가 원자 항이거나 항 전체가 추상화이면 겉모양이 끝까지 남는다고 말합니다. $v_0 N_1 N_2$를 아무리 줄여도 $v_0$에 인수 둘을 준 꼴이고, 걸음은 인수 안에서만 일어납니다. 두 항이 베타 동치가 아니라는 것을 보일 때 이 겉모양을 견줍니다.

(4)는 줄이기와 넣기의 순서를 바꾸어도 된다는 것입니다. 몸통 $M$이 한 걸음 줄면 넣은 뒤에도 한 걸음 줄어듭니다. 하지만 넣는 항 $N$이 한 걸음 줄면 $M[N]$에서는 $N$이 들어간 자리마다 한 걸음씩 들 수 있습니다. 그 자리가 없으면 항이 그대로입니다. 그래서 (ii)와 (iii)은 한 걸음이 아니라 여러 걸음으로 적혀 있습니다.

축약이라고 부르지만 항이 짧아진다는 보장은 없습니다. $\boldsymbol{\Omega}$는 한 걸음을 가면 자기 자신이 되고, 아래 예처럼 끝없이 길어지는 항도 있습니다.

## 성질의 증명

:::idea
한 걸음의 관계는 닫힘으로 정했으므로, 한 걸음에 관한 주장은 $B_\beta$의 쌍에서 확인하고 적용과 추상화에 맞는지 보면 됩니다. $B_\beta$의 쌍에서는 대입의 합성 (6)이 일을 합니다. 여러 걸음에 관한 주장은 합류하는 관계의 (5)로 한 걸음에서 옮깁니다.
:::

:::hint
(4)의 (i)은 관계 "모든 $\sigma$에서 $\operatorname{sub}_\sigma(M) \to_\beta \operatorname{sub}_\sigma(M')$이다"가 $B_\beta$를 포함하고 적용과 추상화에 맞는 것을 보이면 됩니다. 추상화에서 $\sigma$가 $\sigma{\uparrow}$로 바뀌므로 "모든 $\sigma$에서"를 관계 안에 넣어 둡니다.
:::

:::hint
(5)에서 어려운 것은 $\operatorname{ren}_\xi(A)\operatorname{ren}_\xi(B)$의 맨 바깥을 바꾼 경우입니다. 이름 바꾸기는 꼴을 바꾸지 않으므로 $A$도 추상화입니다.
:::

:::hint
(9)는 인수를 하나 넣을 때마다 "$x_1$의 자리에 $N_1$을 기록한 대입"이 남는다고 보고 $k$에 대한 귀납법을 씁니다. 대입의 합성 (7)과 이름 있는 추상화의 (1)이 필요합니다.
:::

:::proof
람다 항의 진술을 "항의 (2)", [[composition-of-substitutions|대입의 합성]]의 진술을 "합성의 (6)", 합류하는 관계의 진술을 "관계의 (5)", 닫힌 가장 작은 부분집합의 진술을 "닫힘의 (3)"처럼 인용한다. $S$가 적용과 추상화에 맞는다는 것은 $R_\Lambda$의 규칙의 전제가 $S$에 들면 결론이 $S$에 든다는 것이므로 $R_\Lambda$에 대해 닫혀 있다는 것과 같은 말이고, 가장 작다는 것은 닫힘의 (1)–(3)이다.

**(1)** 오른쪽이 성립하면 $M \to_\beta P$ 꼴의 관계가 성립한다는 것은 닫힘의 (1)과 (2)이다. 거꾸로 $Q \to_\beta P$이면 닫힘의 (5)에 의해 $(Q, P)$는 $B_\beta$의 원소이거나, 전제 $(M, M')$이 $M \to_\beta M'$인 규칙의 결론이다. 앞의 경우 $Q$는 적용이고 왼쪽 성분이 추상화이다. 뒤의 경우 $Q$는 적용이거나 추상화이다. 따라서 $Q$가 변수나 상수일 수 없고, 항의 (2)에 의해 $Q = \lambda M$이면 추상화의 규칙뿐이고 $Q = MN$이면 나머지 셋이 (iii), (i), (ii)를 준다. 성분이 하나로 정해지는 것도 항의 (2)이다.

**(2)** $M$을 $MN$으로, $N$을 $M'N$으로, $M$을 $\lambda M$으로 보내는 함수에 관계의 (5)를 쓰면 $MN \twoheadrightarrow_\beta M'N \twoheadrightarrow_\beta M'N'$이고 $\lambda M \twoheadrightarrow_\beta \lambda M'$이다. $=_\beta$도 관계의 (5)에 의해 같다. $=_\beta$는 관계의 (3)에 의해 $\to_\beta$를, 따라서 $B_\beta$를 포함하는 동치관계이다. $E$가 $B_\beta$를 포함하고 적용과 추상화에 맞는 동치관계이면 $E$는 $\to_\beta$를 포함하므로 관계의 (3)에 의해 $=_\beta$를 포함한다.

**(3)** 첫 문장은 (1)을 $n$번 쓴 것이다. 곧 $n = 0$이면 두 쪽이 같고, $\lambda M \to_\beta^n \lambda M'' \to_\beta P$이면 (1)에 의해 $P = \lambda M'$, $M'' \to_\beta M'$이다.

둘째 문장은 $k$에 대한 귀납법으로 보인다. $k = 0$이면 (1)에 의해 걸음이 없고 $i$도 없다. $k$에서 $k + 1$로 갈 때 $Q = aN_1 \cdots N_k$는 $k = 0$이면 원자 항, $k \ge 1$이면 적용이므로 추상화가 아니다. 따라서 $QN_{k+1}$에서 나가는 걸음은 (1)의 (i)이나 (ii)이고, (i)에는 귀납 가정을 쓴다.

셋째 문장의 한쪽은 걸음의 수에 대한 귀납법으로 둘째 문장에서 나온다. 다른 쪽은 (2)를 $k$번 쓴 것이다.

**(4)** (i) 모든 대입 $\sigma$에서 $\operatorname{sub}_\sigma(M) \to_\beta \operatorname{sub}_\sigma(M')$이라는 관계를 $T$라 하자. 합성의 (6)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma((\lambda M)N) \\
&= (\lambda \operatorname{sub}_{\sigma{\uparrow}}(M)) \operatorname{sub}_\sigma(N) \\
&\to_\beta \operatorname{sub}_{\sigma{\uparrow}}(M)[\operatorname{sub}_\sigma(N)] \\
&= \operatorname{sub}_\sigma(M[N])
\end{aligned}
$$
이므로 $T$는 $B_\beta$를 포함한다. $\operatorname{sub}$의 등식에 의해 $T$는 적용에 맞고, $M \mathrel{T} M'$이면 $\operatorname{sub}_{\sigma{\uparrow}}(M) \to_\beta \operatorname{sub}_{\sigma{\uparrow}}(M')$이므로 추상화에도 맞는다. 따라서 $T$는 $\to_\beta$를 포함한다. 합성의 (1)에 의해 $\operatorname{ren}_\xi$는 $\operatorname{sub}_{v \circ \xi}$이므로 이름 바꾸기에서도 성립한다.

(ii) 모든 $\sigma$, $\sigma'$에 대한 주장으로 두고 $M$에 대한 귀납법(항의 (1))을 쓴다. $M = v_m$이면 가정이고, 상수이면 두 변이 같으며, 적용이면 귀납 가정과 (2)이다. $M = \lambda P$라 하자. $m \in \operatorname{FV}(P)$이면 $m = 0$이고 $\sigma{\uparrow}(0) = v_0 = \sigma'{\uparrow}(0)$이거나, $m = j + 1$이고 $j \in \operatorname{FV}(\lambda P)$이다. 뒤의 경우 $\sigma(j) \twoheadrightarrow_\beta \sigma'(j)$이므로 (i)과 관계의 (5)에 의해 $\operatorname{ren}_{\mathsf{s}}(\sigma(j)) \twoheadrightarrow_\beta \operatorname{ren}_{\mathsf{s}}(\sigma'(j))$, 곧 $\sigma{\uparrow}(m) \twoheadrightarrow_\beta \sigma'{\uparrow}(m)$이다. 귀납 가정과 (2)에 의해 $\operatorname{sub}_\sigma(\lambda P) = \lambda \operatorname{sub}_{\sigma{\uparrow}}(P) \twoheadrightarrow_\beta \lambda \operatorname{sub}_{\sigma'{\uparrow}}(P)$이다.

(iii) (i)과 관계의 (5)에 의해 $M[N] \twoheadrightarrow_\beta M'[N]$이고, (ii)에 의해 $M'[N] \twoheadrightarrow_\beta M'[N']$이다. $N \cdot v$와 $N' \cdot v$의 값은 $0$에서만 다르기 때문이다. $M[N/x]$도 $v[n := N]$과 $v[n := N']$이 한 곳에서만 다르므로 같다.

(iv) (ii)와 (iii)의 증명에서 $\twoheadrightarrow_\beta$를 $=_\beta$로 바꾸면 된다. 쓴 것은 (2), (i), 관계의 (5)뿐이고 모두 $=_\beta$에서도 성립한다. 마지막 문장은 (i)과 관계의 (5)이다.

**(5)** 오른쪽이 성립하면 (i)과 관계의 (5)에 의해 왼쪽이 성립한다. $n = 1$일 때 거꾸로를 모든 $\xi$에 대한 주장으로 두고 $M$에 대한 귀납법으로 보인다. $M$이 원자 항이면 $\operatorname{ren}_\xi(M)$도 원자 항이어서 걸음이 없다. $M = \lambda L$이면 (1)에 의해 $P = \lambda P'$, $\operatorname{ren}_{\xi{\uparrow}}(L) \to_\beta P'$이고, 귀납 가정에 의해 $P' = \operatorname{ren}_{\xi{\uparrow}}(L')$, $L \to_\beta L'$이므로 $M' = \lambda L'$이다. $M = AB$라 하자. $\operatorname{ren}_\xi(A)\operatorname{ren}_\xi(B) \to_\beta P$가 (1)의 (i)이나 (ii)이면 귀납 가정에서 나온다. (iii)이면 $\operatorname{ren}_\xi(A)$가 추상화이므로 이름 바꾸기와 동시 대입의 (4)에 의해 $A = \lambda L$이고, 합성의 (6)에 의해
$$
\begin{aligned}
P &= \operatorname{ren}_{\xi{\uparrow}}(L)[\operatorname{ren}_\xi(B)] \\
&= \operatorname{ren}_\xi(L[B])
\end{aligned}
$$
이다. $M' = L[B]$로 두면 된다. 일반적인 $n$은 $n = 1$인 경우를 $n$번 쓴 것이다.

**(6)** 관계 "$\operatorname{FV}(M') \subseteq \operatorname{FV}(M)$이고 $M'$에 나오는 상수의 기호는 모두 $M$에 나온다"는 $\operatorname{FV}$의 등식에 의해 적용과 추상화에 맞고, 반사적이고 추이적이다. $B_\beta$를 포함한다는 것은 람다 항의 자유 변수의 (3)과 이름 바꾸기와 동시 대입의 (5)이다. $M[N]$에 나오는 상수의 기호는 $M$에 나오거나 $N \cdot v$의 어떤 값에 나오고, 그 값은 $N$이거나 변수이기 때문이다. 따라서 이 관계는 $\to_\beta$를, 관계의 (2)에 의해 $\twoheadrightarrow_\beta$를 포함한다.

**(7)** $M \to_\beta P$인 $P$ 전체의 집합을 $D(M)$이라 하고 $M$에 대한 귀납법을 쓴다. (1)에 의해 원자 항에서 $D(M) = \emptyset$이고, $D(\lambda M)$은 $D(M)$의 원소에 $\lambda$를 붙인 것 전체이므로 [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 유한집합이다. $D(MN)$은 $D(M)$의 상, $D(N)$의 상, 그리고 $M$이 추상화일 때 원소 하나인 집합의 합집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 유한집합이다.

**(8)** $x = v_m$이라 하면 $\lambda x.M = \lambda(\operatorname{ren}_{\xi_m}(M))$이다. $(\lambda x.M)N \to_\beta \operatorname{ren}_{\xi_m}(M)[N]$이고 이것은 이름 있는 추상화의 (1)에 의해 $M[N/x]$이다. (3)과 (5)에 의해 $\lambda x.M \to_\beta^n P$인 것은 정확히 $P = \lambda(\operatorname{ren}_{\xi_m}(M')) = \lambda x.M'$이고 $M \to_\beta^n M'$인 $M'$이 있을 때이다. 마지막 문장은 $n = 1$인 경우와 관계의 (5)이다.

**(9)** 둘째 식을 보이면 $\sigma = v$로 두어 첫째 식이 나온다. 모든 $\sigma$에 대한 주장으로 두고 [[mathematical-induction|귀납법]]을 $k = 1$에서 시작한다. $x_1 = v_m$, $N = N_1$이라 하자. $\operatorname{sub}$의 등식, 합성의 (7), 이름 있는 추상화의 (1)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\lambda x_1.M)N \\
&= \bigl(\lambda \operatorname{sub}_{\sigma{\uparrow}}(\operatorname{ren}_{\xi_m}(M))\bigr)N \\
&\to_\beta \operatorname{sub}_{\sigma{\uparrow}}(\operatorname{ren}_{\xi_m}(M))[N] \\
&= \operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\xi_m}(M)) \\
&= \operatorname{sub}_{\sigma[m := N]}(M)
\end{aligned}
$$
이다. $k$에서 성립한다고 하고 $L = \lambda x_2 \cdots x_{k+1}.M$이라 하자. 방금 보인 것에 의해 $\operatorname{sub}_\sigma(\lambda x_1.L)N_1 \to_\beta \operatorname{sub}_\rho(L)$이고 $\rho = \sigma[n_1 := N_1]$이다. 양변을 $N_2, \dots, N_{k+1}$에 차례로 적용해도 한 걸음이고, 귀납 가정에 의해 $\operatorname{sub}_\rho(L)N_2 \cdots N_{k+1} \to_\beta^k \operatorname{sub}_{\rho'}(M)$이다. $\rho'$은 $\rho$의 값을 $n_2, \dots, n_{k+1}$에서 바꾼 것이고, $n_1$은 이들과 다르므로 $\rho'$은 $k + 1$일 때의 $\sigma'$이다.

**(10)** 어느 두 개도 같지 않은 $x$, $y$, $z$로 $\mathsf{I} = \lambda x.x$, $\mathsf{K} = \lambda xy.x$, $\mathsf{S} = \lambda xyz.xz(yz)$로 쓰고(이름 있는 추상화의 (8)) (9)를 쓰면 앞의 세 식이다. $x = v_m$이면 $\operatorname{ren}_{\xi_m}(v_mv_m) = v_0v_0$이므로 $\lambda x.xx = \lambda(v_0v_0)$이다. $\boldsymbol{\Omega}$는 $\operatorname{FV}(\lambda(v_0v_0)) = \emptyset$이므로 닫힌 항이고 상수가 나오지 않는다. (3)에 의해 $v_0v_0$에서 나가는 걸음이 없고, (1)에 의해 $\lambda(v_0v_0)$에서도 없다. 따라서 $\boldsymbol{\Omega}$에서 나가는 걸음은 (1)의 (iii)뿐이고, 그 결과는 $(v_0v_0)[\lambda(v_0v_0)] = \boldsymbol{\Omega}$이다.

**(11)** 항 $M$에 $\lambda$를 $k$번 붙인 항을 $\lambda^k M$으로 쓴다. 먼저 대입 $\sigma$와 항 $P_1, \dots, P_k$에 대하여, $\tau$를 $1 \le i \le k$이면 $\tau(k - i) = P_i$, $m \ge k$이면 $\tau(m) = \sigma(m - k)$인 대입이라 할 때
$$\operatorname{sub}_\sigma(\lambda^k M)P_1 \cdots P_k \to_\beta^k \operatorname{sub}_\tau(M)$$
임을 $k$에 대한 귀납법으로 모든 $\sigma$에서 보인다. $k = 0$이면 $\tau = \sigma$이다. $k + 1$일 때 합성의 (7)에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(\lambda(\lambda^k M))P_1 \\
&\quad \to_\beta \operatorname{sub}_{\sigma{\uparrow}}(\lambda^k M)[P_1] \\
&\quad = \operatorname{sub}_{P_1 \cdot \sigma}(\lambda^k M)
\end{aligned}
$$
이다. 양변을 $P_2, \dots, P_{k+1}$에 차례로 적용하고 귀납 가정을 대입 $P_1 \cdot \sigma$와 항 $P_2, \dots, P_{k+1}$에 쓴다. 얻는 대입의 값은 $2 \le i \le k + 1$일 때 $k - (i - 1) = (k + 1) - i$에서 $P_i$이고, $k$에서 $(P_1 \cdot \sigma)(0) = P_1$이며, $m \ge k + 1$에서 $\sigma(m - k - 1)$이므로 $k + 1$일 때의 $\tau$이다.

이제 $M \mathrel{E} N$이라 하자. 람다 항의 자유 변수의 (1)에 의해 $\operatorname{FV}(M) \cup \operatorname{FV}(N)$의 수가 모두 $k$보다 작은 $k$가 있다. $P_i = \sigma(k - i)$로 두면 $E$가 적용과 추상화에 맞으므로 $(\lambda^k M)P_1 \cdots P_k \mathrel{E} (\lambda^k N)P_1 \cdots P_k$이다. 위의 식을 대입 $v$에 쓰면 두 변은 $\operatorname{sub}_\tau(M)$과 $\operatorname{sub}_\tau(N)$으로 베타 축약되고, $m < k$에서 $\tau(m) = \sigma(m)$이므로 람다 항의 자유 변수의 (2)에 의해 이것은 $\operatorname{sub}_\sigma(M)$과 $\operatorname{sub}_\sigma(N)$이다. $E$는 $\to_\beta$를 포함하는 동치관계이므로 $\operatorname{sub}_\sigma(M) \mathrel{E} \operatorname{sub}_\sigma(N)$이다. $x = v_m$이면 $\lambda x.M = \lambda(\operatorname{ren}_{\xi_m}(M))$이고 $\operatorname{ren}_{\xi_m} = \operatorname{sub}_{v \circ \xi_m}$이므로 둘째 주장이 나온다.
:::

## 예시와 반례

:::example[두 순서로 줄이기]
$x$, $y$, $z$가 어느 두 개도 같지 않은 변수일 때 $M = (\lambda x.xy)((\lambda z.zz)\mathsf{I})$를 줄입니다. 바깥부터 하면
$$
\begin{aligned}
M &\to_\beta (\lambda z.zz)\mathsf{I}\,y \to_\beta \mathsf{I}\mathsf{I}y \\
&\to_\beta \mathsf{I}y \to_\beta y
\end{aligned}
$$
입니다. 안쪽부터 하면
$$
\begin{aligned}
M &\to_\beta (\lambda x.xy)(\mathsf{I}\mathsf{I}) \to_\beta (\lambda x.xy)\mathsf{I} \\
&\to_\beta \mathsf{I}y \to_\beta y
\end{aligned}
$$
입니다. 중간의 항은 다르지만 끝은 같습니다.
:::

:::example[Ω 에서 나가는 걸음]
$\boldsymbol{\Omega}$는 한 걸음을 가도 $\boldsymbol{\Omega}$이므로 모든 $n$에서 $\boldsymbol{\Omega} \to_\beta^n \boldsymbol{\Omega}$입니다. 더 나쁜 항도 있습니다. $A = \lambda(v_0v_0v_1)$로 두면 $AA \to_\beta AAv_0$이고, 이어서 $AAv_0v_0$, $AAv_0v_0v_0$으로 끝없이 길어집니다.
:::

:::example[번호가 내려가는 축약]
$(\lambda(v_0v_1))v_5 \to_\beta (v_0v_1)[v_5] = v_5v_0$입니다. $\lambda$ 안의 $v_1$은 바깥의 $v_0$을 가리키고 있었으므로 $\lambda$가 사라지면 $v_0$이 됩니다. 이름으로 적으면 $x = v_0$, $w = v_5$이고 $y$가 이 둘과 다를 때 $(\lambda y.yx)w \to_\beta wx$입니다.
:::

:::counterexample[한 걸음씩으로는 다시 만나지 못하는 갈림]
$M = (\lambda v_1)(\mathsf{I}v_3)$은 바깥을 바꾸면 $v_1[\mathsf{I}v_3] = v_0$이 되고, 안쪽을 바꾸면 $(\lambda v_1)v_3$이 됩니다. $v_0$에서는 더 나갈 걸음이 없으므로 $\to_\beta$는 다이아몬드 성질을 갖지 않습니다. 뒤의 항이 한 걸음을 더 가면 $v_0$이므로 두 길이 만나기는 합니다.
:::

:::counterexample[인수가 한 걸음 줄어도 넣은 결과는 여러 걸음이 필요하다]
$M = v_0v_0$, $N = \mathsf{I}v_3$, $N' = v_3$이면 $N \to_\beta N'$입니다. $M[N] = (\mathsf{I}v_3)(\mathsf{I}v_3)$에서 $M[N'] = v_3v_3$으로 가려면 두 걸음이 필요합니다. $M = v_1$이면 $M[N] = M[N'] = v_0$이어서 걸음이 없습니다. 그래서 (4)의 (iii)에서 $\twoheadrightarrow_\beta$를 $\to_\beta$로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$MN \to_\beta P$이면 $P$는 언제나 적용인가?]
아닙니다. $\mathsf{I}v_2 \to_\beta v_2$처럼 (1)의 (iii)에서는 $P$가 어떤 꼴이든 될 수 있습니다. $M$이 추상화가 아니면 (i)이나 (ii)이므로 $P$는 적용입니다.
:::

:::check[$\mathsf{K}\mathsf{I}$에 두 항 $M$, $N$을 차례로 주면 무엇이 되는가?]
$\mathsf{K}\mathsf{I}M \twoheadrightarrow_\beta \mathsf{I}$이므로 $\mathsf{K}\mathsf{I}MN \twoheadrightarrow_\beta \mathsf{I}N \to_\beta N$입니다. $\mathsf{K}$가 앞의 인수를 골라내는 데 비해 $\mathsf{K}\mathsf{I}$는 뒤의 인수를 골라냅니다.
:::

:::check[$M[N] =_\beta M[N']$이면 $N =_\beta N'$인가?]
일반적으로 아닙니다. $M = v_1$이면 $N$과 $N'$이 무엇이든 $M[N] = M[N'] = v_0$입니다. (4)의 (iv)는 반대 방향만 말합니다.
:::
