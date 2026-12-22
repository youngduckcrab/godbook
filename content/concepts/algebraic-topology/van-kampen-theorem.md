---
title: 판 카펜 정리
title_en: The van Kampen Theorem
aliases: [자이페르트–판 카펜 정리, 열린집합 둘로 덮은 공간의 기본군, van Kampen theorem, van Kampen's theorem, Seifert–van Kampen theorem]
kind: theorem
field: algebraic-topology
msc: ["57M05", "55Q05"]
level: undergrad
summary: 공간을 경로연결인 열린집합 둘로 덮고 그 교집합도 경로연결이면, 교집합의 점을 밑점으로 하는 전체의 기본군은 두 조각의 기본군을 교집합의 기본군을 따라 붙인 융합곱이다. 두 조각의 기본군의 표시를 알면 전체의 기본군의 표시를 바로 적을 수 있다. 교집합이 경로연결이라는 가정은 뺄 수 없다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, function-composition, finite-set, mathematical-induction, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, archimedean-property, well-ordering-principle, metric-space-examples, metric-subspace-topology, open-ball, topological-space, continuous-map, subspace-topology, subspace-and-continuity, product-topology, max-metric-and-product-topology, homeomorphism, compact-space, closed-interval-is-compact, product-of-compact-spaces, lebesgue-number-lemma, connected-space, intermediate-value-theorem-for-connected-spaces, complex-number, complex-field, unit-circle-parametrization, circle-from-interval, continuity-of-complex-operations, continuous-path, path-connected-space, path-homotopy, reparametrization-of-paths, groupoid-laws-for-paths, fundamental-group, change-of-base-point, induced-homomorphism, simply-connected-space, fundamental-group-of-a-product, punctured-plane-not-simply-connected, exponential-covering-of-circle, fundamental-group-of-circle, group, group-homomorphism, homomorphism-kernel-and-image, group-isomorphism, finite-product-in-a-group, finite-preimages-lemma, subgroup-generated-by-a-subset, normal-closure, universal-property-of-free-groups, group-presentation, free-product-of-groups, amalgamated-product]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "4절 The van Kampen theorem, 식 (4.3)과 그 앞뒤, Theorem 4.4, Corollary 4.5 와 증명, p. 11–12; Corollary 4.7, Corollary 4.8 과 증명, p. 13"
    checked: original
    note: "Corollary 4.7 이 (3)이고, Theorem 4.4 (1)이 (1), Theorem 4.4 (2)와 Corollary 4.5 가 (4)의 핵이다. 출처의 Theorem 4.4 는 열린집합의 족 {Xⱼ} 로 덮는 꼴로, 둘씩의 교집합이 경로연결이면 전사이고 셋씩의 교집합이 경로연결이면 핵이 식 (4.3)의 원소들을 품는 가장 작은 정규부분군이라고 진술한다. 이 항목은 열린집합 둘로 덮는 꼴만 싣는다. 전사의 증명은 출처와 같이 르베그 수로 경로를 자르고 자른 점마다 밑점과 잇는 경로를 끼운다. 핵의 증명은 다르다. 출처는 호모토피를 작은 직사각형으로 자르고, 꼭짓점마다 직사각형이 셋까지만 만나도록 조금 옮긴 뒤 곱을 N 을 법으로 고쳐 나간다. 이 항목은 준동형 두 개를 먼저 주고 자른 경로에서 그 값의 곱을 만들어, 자르는 방법과 이름표와 끼운 경로를 바꾸어도 곱이 같다는 것을 보인다. 그래서 직사각형을 옮기지 않는다. 출처는 p. 11 에서 원을 축약가능한 열린집합 둘의 합집합으로 보아 Φ 가 전사가 아닌 예로 든다. (7)이 같은 예이다. 예시 '구멍을 메우면 사라지는 경로'는 2차원 세포를 붙이면 그 둘레의 경로류가 항등원이 된다는 Corollary 4.8 의 n = 2 인 경우와 같은 발상이다."
  - ref: chen-napkin
    loc: "Fundamental groups 장, 문제 절의 문제 Special case of Seifert-van Kampen 과 그 뒤 문단, topology/fundamental-group.tex:692–708"
    checked: original
    note: "출처의 문제는 연결인 두 열린집합의 기본군이 자명하고 교집합이 공집합이 아니며 경로연결이면 전체의 기본군도 자명하다는 것이다. 뒤 문단은 일반의 정리가 π₁(U), π₁(V), π₁(U ∩ V) 로 π₁(X) 를 구하는 식을 준다고 적고, 원을 두 열린집합의 합집합으로 적으면서 U ∩ V 를 연결로 할 수 없으므로 이 정리로 원의 기본군을 구할 수 없다고 적는다. 확인 질문 '원을 단일연결인 열린집합 둘로 덮고 그 교집합을 경로연결로 할 수 있는가?' 가 이 문단과 같은 내용이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
위상공간과 열린집합은 [[topological-space|위상공간]], 부분공간 위상은 [[subspace-topology|부분공간 위상]], 경로연결 부분집합은 [[path-connected-space|경로연결 공간]], 단일연결 공간은 [[simply-connected-space|단일연결 공간]]의 것이다. 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group|기본군]], 경로류 $[\gamma]$는 [[path-homotopy|경로 호모토피와 경로류]], 유도 준동형 $f_*$는 [[induced-homomorphism|연속사상이 유도하는 준동형]]의 것이다. $\langle S \rangle$와 "생성한다"는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], $\operatorname{Ncl}$은 [[normal-closure|정규닫힘]]의 것이다. 자유곱 $P \amalg Q$와 딸린 준동형 $j_P$, $j_Q$는 [[free-product-of-groups|자유곱]], 융합곱 $P \amalg_C Q$와 "합친 준동형"은 [[amalgamated-product|융합곱]]의 것이다. $F(S)$와 $\widehat{\varphi}$는 [[universal-property-of-free-groups|자유군의 보편 성질]], "$\varphi$로 표시를 갖는다"와 유한 표시는 [[group-presentation|생성원과 관계로 정한 군]]의 것이다.

**가정과 기호.** $X$가 위상공간이고, $U$와 $V$가 $X$의 열린집합이며 $X = U \cup V$라 하자. 세 집합 $U$, $V$, $U \cap V$는 모두 $X$의 경로연결 부분집합이고 $x_0 \in U \cap V$라 하자. 부분집합에는 부분공간 위상을 준다. 네 포함함수를
$$
\begin{aligned}
&i_U : U \cap V \to U, \\
&i_V : U \cap V \to V, \\
&j_U : U \to X, \quad j_V : V \to X
\end{aligned}
$$
로 쓰고, 유도 준동형은 모두 $x_0$에서의 것으로 한다. 세 군을
$$
\begin{aligned}
P &= \pi_1(U, x_0), \\
Q &= \pi_1(V, x_0), \\
C &= \pi_1(U \cap V, x_0)
\end{aligned}
$$
으로 줄여 쓴다. $(i_U)_* : C \to P$와 $(i_V)_* : C \to Q$는 단사가 아니어도 된다.

(1)–(6)은 이 가정 아래에서 성립한다.

1. (생성) $\pi_1(X, x_0)$은 $(j_U)_*(P) \cup (j_V)_*(Q)$로 생성된다. 더 일반적으로, $P_0$이 $P$를 생성하고 $Q_0$이 $Q$를 생성하면 $(j_U)_*(P_0) \cup (j_V)_*(Q_0)$은 $\pi_1(X, x_0)$을 생성한다.
2. (보편 성질) $G$가 군이고 $g_U : P \to G$와 $g_V : Q \to G$가 준동형이라 하자. $h \circ (j_U)_* = g_U$이고 $h \circ (j_V)_* = g_V$인 준동형 $h : \pi_1(X, x_0) \to G$가 있는 것은 정확히 $g_U \circ (i_U)_* = g_V \circ (i_V)_*$일 때이다. 그때 이런 $h$는 하나뿐이다.
3. (판 카펜 정리) $(j_U)_* \circ (i_U)_* = (j_V)_* \circ (i_V)_*$이고, $(i_U)_*$와 $(i_V)_*$에 대한 융합곱 $P \amalg_C Q$에서 $(j_U)_*$와 $(j_V)_*$를 합친 준동형
   $$
   P \amalg_C Q \to \pi_1(X, x_0)
   $$
   은 동형사상이다.
4. (핵) $C_0$이 $C$를 생성하면, $(j_U)_*$와 $(j_V)_*$를 합친 준동형 $P \amalg Q \to \pi_1(X, x_0)$은 전사이고 그 핵은
   $$
   \begin{aligned}
   \operatorname{Ncl}_{P \amalg Q}(\{&j_P((i_U)_*(c)) \\
   &\ \cdot j_Q((i_V)_*(c))^{-1} : \\
   &c \in C_0\})
   \end{aligned}
   $$
   이다.
5. (표시) $S_1 \cap S_2 = \emptyset$이고, $P$가 $\varphi_1 : S_1 \to P$로 표시 $\langle S_1 \mid R_1 \rangle$을, $Q$가 $\varphi_2 : S_2 \to Q$로 표시 $\langle S_2 \mid R_2 \rangle$를 갖는다고 하자. $C_0$이 $C$를 생성하고, 함수 $\mu : C_0 \to F(S_1)$과 $\nu : C_0 \to F(S_2)$가 모든 $c \in C_0$에서 $\widehat{\varphi_1}(\mu(c)) = (i_U)_*(c)$, $\widehat{\varphi_2}(\nu(c)) = (i_V)_*(c)$를 만족한다고 하자. 그러면 $\pi_1(X, x_0)$은 $s \in S_1$에서 $(j_U)_*(\varphi_1(s))$, $t \in S_2$에서 $(j_V)_*(\varphi_2(t))$를 값으로 하는 함수로 표시
   $$
   \begin{aligned}
   &\langle S_1 \cup S_2 \mid R_1 \cup R_2 \cup {} \\
   &\quad \{\mu(c)\nu(c)^{-1} : c \in C_0\} \rangle
   \end{aligned}
   $$
   를 갖는다.
6. (유한 생성과 유한 표시) $P$와 $Q$가 유한집합으로 생성되면 $\pi_1(X, x_0)$도 유한집합으로 생성된다. $P$와 $Q$가 유한 표시를 갖는 군이고 $C$가 유한집합으로 생성되면 $\pi_1(X, x_0)$은 유한 표시를 갖는 군이다.
7. ($U \cap V$의 경로연결은 뺄 수 없다) $X$가 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 원 $\mathbb{T}$이고 $U = \mathbb{T} - \{i\}$, $V = \mathbb{T} - \{-i\}$, $x_0 = 1$이라 하자. $U$와 $V$는 $\mathbb{T}$의 열린집합이고 단일연결 공간이며 $\mathbb{T} = U \cup V$, $1 \in U \cap V$이다. 그러나 $U \cap V$는 경로연결이 아니고, (1)의 결론은 성립하지 않는다.
:::

:::english
Topological spaces, open sets, the subspace topology, path-connected subsets, simply connected spaces, loops, the fundamental group $\pi_1(X, x_0)$, path classes $[\gamma]$, induced homomorphisms $f_*$, $\langle S \rangle$, "generates", the normal closure $\operatorname{Ncl}$, the free product $P \amalg Q$ with its attached homomorphisms $j_P$, $j_Q$, the amalgamated product $P \amalg_C Q$, combined homomorphisms, $F(S)$, $\widehat{\varphi}$, "has the presentation via $\varphi$" and finite presentations are as in the corresponding entries.

**Assumptions and notation.** Let $X$ be a topological space and let $U$ and $V$ be open sets of $X$ with $X = U \cup V$. Let $U$, $V$ and $U \cap V$ all be path-connected subsets of $X$, and let $x_0 \in U \cap V$. Subsets have the subspace topology. Write $i_U : U \cap V \to U$, $i_V : U \cap V \to V$, $j_U : U \to X$, $j_V : V \to X$ for the four inclusion maps; all induced homomorphisms are taken at $x_0$. Abbreviate $P = \pi_1(U, x_0)$, $Q = \pi_1(V, x_0)$, $C = \pi_1(U \cap V, x_0)$. The homomorphisms $(i_U)_* : C \to P$ and $(i_V)_* : C \to Q$ need not be injective.

Statements 1–6 hold under these assumptions.

1. (Generation) $\pi_1(X, x_0)$ is generated by $(j_U)_*(P) \cup (j_V)_*(Q)$. More generally, if $P_0$ generates $P$ and $Q_0$ generates $Q$, then $(j_U)_*(P_0) \cup (j_V)_*(Q_0)$ generates $\pi_1(X, x_0)$.
2. (Universal property) Let $G$ be a group and $g_U : P \to G$, $g_V : Q \to G$ homomorphisms. A homomorphism $h : \pi_1(X, x_0) \to G$ with $h \circ (j_U)_* = g_U$ and $h \circ (j_V)_* = g_V$ exists exactly when $g_U \circ (i_U)_* = g_V \circ (i_V)_*$. In that case it is unique.
3. (The van Kampen theorem) $(j_U)_* \circ (i_U)_* = (j_V)_* \circ (i_V)_*$, and the homomorphism $P \amalg_C Q \to \pi_1(X, x_0)$ combining $(j_U)_*$ and $(j_V)_*$, from the amalgamated product with respect to $(i_U)_*$ and $(i_V)_*$, is an isomorphism.
4. (Kernel) If $C_0$ generates $C$, then the homomorphism $P \amalg Q \to \pi_1(X, x_0)$ combining $(j_U)_*$ and $(j_V)_*$ is surjective, and its kernel is the normal closure in $P \amalg Q$ of $\{j_P((i_U)_*(c))\,j_Q((i_V)_*(c))^{-1} : c \in C_0\}$.
5. (Presentation) Let $S_1 \cap S_2 = \emptyset$, let $P$ have the presentation $\langle S_1 \mid R_1 \rangle$ via $\varphi_1 : S_1 \to P$, and let $Q$ have the presentation $\langle S_2 \mid R_2 \rangle$ via $\varphi_2 : S_2 \to Q$. Let $C_0$ generate $C$, and let functions $\mu : C_0 \to F(S_1)$ and $\nu : C_0 \to F(S_2)$ satisfy $\widehat{\varphi_1}(\mu(c)) = (i_U)_*(c)$ and $\widehat{\varphi_2}(\nu(c)) = (i_V)_*(c)$ for all $c \in C_0$. Then $\pi_1(X, x_0)$ has the presentation
   $$
   \begin{aligned}
   &\langle S_1 \cup S_2 \mid R_1 \cup R_2 \cup {} \\
   &\quad \{\mu(c)\nu(c)^{-1} : c \in C_0\} \rangle
   \end{aligned}
   $$
   via the function with value $(j_U)_*(\varphi_1(s))$ at $s \in S_1$ and $(j_V)_*(\varphi_2(t))$ at $t \in S_2$.
6. (Finite generation and finite presentation) If $P$ and $Q$ are generated by finite sets, so is $\pi_1(X, x_0)$. If $P$ and $Q$ are finitely presented and $C$ is generated by a finite set, then $\pi_1(X, x_0)$ is finitely presented.
7. (Path-connectedness of $U \cap V$ cannot be dropped) Let $X$ be the circle $\mathbb{T}$, $U = \mathbb{T} - \{i\}$, $V = \mathbb{T} - \{-i\}$ and $x_0 = 1$. Then $U$ and $V$ are open sets of $\mathbb{T}$ and simply connected spaces, $\mathbb{T} = U \cup V$ and $1 \in U \cap V$. But $U \cap V$ is not path-connected, and the conclusion of 1 fails.
:::

## 직관

두 나라를 오가는 여행을 생각해 봅시다. 국경 지대 $U \cap V$에 집 $x_0$이 있고, 여행은 집에서 떠나 집으로 돌아옵니다. 국경을 넘을 때마다 국경 지대를 따라 집에 잠깐 들렀다가 같은 길로 되돌아온다고 하면, 긴 여행은 한 나라 안에서만 도는 짧은 여행들의 이음이 됩니다. 되돌아온 길은 호모토피로 지워지므로 여행의 경로류는 그대로입니다. 이것이 (1)입니다. 국경 지대가 이어져 있어야 집에 들를 수 있고, 교집합이 경로연결이라는 가정이 여기에 쓰입니다.

그런데 국경 지대 안에서만 도는 여행은 어느 나라의 여행으로도 칠 수 있습니다. $c \in C$는 $P$에서는 $(i_U)_*(c)$로, $Q$에서는 $(i_V)_*(c)$로 적힙니다. 그러므로 두 표기는 전체에서 같은 원소입니다. 판 카펜 정리는 이 밖의 약속이 더 필요하지 않다고 말합니다. 두 군을 나란히 놓고 국경 지대의 이중 표기만 같다고 하면, 그것이 전체의 기본군입니다.

정리를 쓸 때 두 준동형 $(i_U)_*$, $(i_V)_*$가 단사인지 살필 필요는 없습니다. $U \cap V$에서 줄어들지 않는 경로가 $V$ 안에서는 줄어들 수 있고, 그러면 그 경로는 $U$에서 어떤 모습이든 전체에서 항등원이 됩니다. 구멍을 메우는 일이 이렇게 읽힙니다.

증명에서 어려운 쪽은 "더 필요하지 않다"입니다. 같은 경로를 여러 방법으로 자를 수 있고, 조각이 어느 나라에 속하는지도, 집에 들르는 길도 여러 가지입니다. 어떻게 잘라도 두 준동형으로 읽은 값의 곱이 같다는 것을 먼저 확인하고, 그 다음에 호모토피를 바둑판처럼 잘라 한 줄씩 올라갑니다.

## 증명

:::idea
$g_U$, $g_V$가 $U \cap V$ 위에서 맞을 때, 닫힌 연속 경로를 $U$나 $V$에 드는 조각으로 자르고 자른 점마다 $x_0$에서 오는 연속 경로를 끼워 $G$의 원소의 곱을 만든다. 이 곱이 자르는 방법, 이름표, 끼운 경로에 따르지 않고 경로 호모토피로도 바뀌지 않음을 보이면 (2)의 $h$가 정의된다. 나머지는 융합곱의 성질에서 나온다.
:::

:::hint
$X$의 닫힌 연속 경로 $\gamma$를 $N$등분해 조각마다 $U$나 $V$에 들게 하자. $i$번째 조각과 $i + 1$번째 조각이 만나는 점은 어느 집합에 드는가? 그 점과 $x_0$을 그 집합 안에서 이을 수 있는가?
:::

:::hint
끼운 연속 경로 $\alpha_i$를 $\alpha_i'$으로 바꾸면 $i$번째 인수의 오른쪽과 $i + 1$번째 인수의 왼쪽에 $[\alpha_i \ast \alpha_i'^-]$에서 온 원소가 나타난다. 두 조각의 이름표가 다르면 이 닫힌 연속 경로는 어디에 드는가?
:::

:::hint
호모토피 $F$를 정사각형 격자로 자르자. 한 가로줄의 정사각형에 붙인 이름표는 그 줄의 아랫변 경로와 윗변 경로에 모두 맞는다. 세로 변은 끼운 경로를 바꾸는 데 쓴다.
:::

:::proof
"군양 ($n$)"은 [[groupoid-laws-for-paths|경로류의 곱과 군양 법칙]], "연속 경로 ($n$)"은 [[continuous-path|연속 경로]], "융합곱 ($n$)"은 [[amalgamated-product|융합곱]]의 번호이다. 차례로 이을 수 있는 경로류의 곱은 군양 (3)에 의해 괄호를 어떻게 넣어도 같으므로 괄호 없이 쓰고, 상수 연속 경로의 경로류는 군양 (4)에 의해 곱에서 지운다. $x_0$의 상수 연속 경로를 $o$로 쓴다.

$W_1 = U$, $W_2 = V$로 쓰고, $k \in \{1, 2\}$에 대하여 $j_1 = j_U$, $j_2 = j_V$로 쓴다. $X$의 연속 경로 $\delta$의 상이 $W_k$에 포함되면 $\delta$는 $W_k$의 연속 경로이다(연속 경로 (5)). $W_k$에서의 그 경로류를 $[\delta]_k$로 쓰고, $X$에서의 경로류를 $[\delta]$로 쓴다. $k, l \in \{1, 2\}$이면 $W_k \cap W_l$은 $U$, $V$, $U \cap V$ 가운데 하나이므로 경로연결이고 $x_0$을 원소로 갖는다.

**준비 A (부분 연속 경로).** $\gamma$가 위상공간 $Y$의 연속 경로이고 $a, b \in [0, 1]$일 때, $a$에서 $b$까지의 부분 연속 경로(연속 경로 (8))를 $\gamma_{a,b}$로 쓴다. $s$에서의 값은 $\gamma((1 - s)a + sb)$이다. $a, b, c \in [0, 1]$이면 $Y$에서
$$
[\gamma_{a,b}][\gamma_{b,c}] = [\gamma_{a,c}]
$$
이다. 증명: $\ell_{a,b}(s) = (1 - s)a + sb$는 $a$에서 $b$로 가는 $[0, 1]$의 연속 경로이고 $\gamma_{a,b} = \gamma \circ \ell_{a,b}$이다. 연속 경로 (4)에 의해 $\gamma_{a,b} \ast \gamma_{b,c} = \gamma \circ (\ell_{a,b} \ast \ell_{b,c})$이다. $\ell_{a,b} \ast \ell_{b,c}$와 $\ell_{a,c}$는 $0$에서의 값이 모두 $a$이고 $1$에서의 값이 모두 $c$이므로, [[reparametrization-of-paths|연속 경로의 매개변수 바꾸기]]의 (2)에 의해 $\gamma$와의 두 합성은 경로 호모토픽이다.

**준비 B (정사각형).** $I$, $J$가 $[0, 1]$에 포함되는 닫힌구간이고 $K = I \times J$라 하자. $K$의 두 연속 경로가 시작점이 같고 끝점이 같으면 $K$에서 경로 호모토픽이다. 증명: [[product-topology|두 공간의 곱위상]]의 (7)에 의해 $K$의 위상은 $I$와 $J$의 곱위상이다. 두 연속 경로의 첫째 성분은 [[path-homotopy|경로 호모토피와 경로류]]의 (2)의 (i)에 의해 $I$에서 경로 호모토픽이고, 둘째 성분도 $J$에서 그렇다. [[fundamental-group-of-a-product|곱공간의 기본군]]의 (2)에 의해 두 연속 경로는 $K$에서 경로 호모토픽이다.

**자료.** $\gamma$가 $x_0$에서의 $X$의 닫힌 연속 경로라 하자. 다음 셋을 $\gamma$의 **자료**라 부르자(이 증명에서만 쓰는 이름).

- 자연수 $N$.
- $\{1, 2\}$의 원소의 열 $c_1, \dots, c_N$으로서, $1 \le i \le N$인 모든 $i$에서 $\gamma([\tfrac{i-1}{N}, \tfrac{i}{N}]) \subseteq W_{c_i}$인 것.
- $X$의 연속 경로의 열 $\alpha_0, \dots, \alpha_N$으로서, $\alpha_0 = \alpha_N = o$이고, $1 \le i \le N - 1$이면 $\alpha_i$는 $x_0$에서 $\gamma(\tfrac{i}{N})$으로 가며 그 상이 $W_{c_i} \cap W_{c_{i+1}}$에 포함되는 것.

열 $c$를 자료의 **이름표**라 한다. $\gamma_i = \gamma_{(i-1)/N,\,i/N}$으로 쓰면
$$
\beta_i = (\alpha_{i-1} \ast \gamma_i) \ast \alpha_i^-
$$
는 $x_0$에서의 닫힌 연속 경로이고 상은 $W_{c_i}$에 포함된다.

*자료가 있다.* $\gamma^{-1}(U)$와 $\gamma^{-1}(V)$는 $[0, 1]$의 열린집합이고 합집합은 $[0, 1]$이다. $[0, 1]$에 보통 거리의 부분공간 거리를 주면 그 거리위상은 $[0, 1]$의 위상이고([[metric-subspace-topology|거리 부분공간의 위상]]의 (2)) 콤팩트이다([[closed-interval-is-compact|닫힌구간은 콤팩트이다]]의 (1)). [[lebesgue-number-lemma|르베그 수 보조정리]]의 (1)에 의해 이 덮개의 르베그 수 $\delta > 0$이 있고, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $\tfrac{1}{N} < \delta$인 자연수 $N$이 있다. $[\tfrac{i-1}{N}, \tfrac{i}{N}]$은 $\tfrac{i-1}{N}$을 중심으로 하고 반지름이 $\delta$인 $[0, 1]$의 열린 공에 포함되므로 $\gamma^{-1}(U)$나 $\gamma^{-1}(V)$에 포함된다. 앞의 것에 포함되면 $c_i = 1$, 아니면 $c_i = 2$로 둔다. $1 \le i \le N - 1$이면 $\gamma(\tfrac{i}{N})$은 $W_{c_i} \cap W_{c_{i+1}}$의 점이고 이 집합은 경로연결이므로 조건을 만족하는 $\alpha_i$가 있다. 이런 $i$는 $N - 1$개이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (1)을 $X$의 연속 경로 전체의 집합에 써서 열 $\alpha_1, \dots, \alpha_{N-1}$을 얻는다.

**(1)의 증명.** 자료를 하나 잡으면 군양 (5)에 의해 $[\alpha_i^-][\alpha_i]$는 상수 연속 경로의 경로류이므로, $\pi_1(X, x_0)$에서
$$
\begin{aligned}
&[\beta_1][\beta_2] \cdots [\beta_N] \\
&= [\alpha_0][\gamma_1][\gamma_2] \cdots [\gamma_N][\alpha_N^-] \\
&= [\gamma]
\end{aligned}
$$
이다. 마지막 등식은 준비 A를 되풀이해 쓴 것이다. $[\beta_i] = (j_{c_i})_*([\beta_i]_{c_i})$이므로 $[\gamma]$는 $(j_U)_*(P) \cup (j_V)_*(Q)$의 원소의 곱이고, 이 집합은 $\pi_1(X, x_0)$을 생성한다. $P_0$과 $Q_0$이 $P$와 $Q$를 생성한다고 하자. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (6)과 (4)에 의해 $(j_U)_*(P)$와 $(j_V)_*(Q)$는 $\langle (j_U)_*(P_0) \cup (j_V)_*(Q_0) \rangle$에 포함되므로, 이 부분군은 $\pi_1(X, x_0)$ 전체이다.

**(2)의 증명.** $j_U \circ i_U$와 $j_V \circ i_V$는 둘 다 포함함수 $U \cap V \to X$이므로 연속사상이 유도하는 준동형의 (3)에 의해
$$
(j_U)_* \circ (i_U)_* = (j_V)_* \circ (i_V)_*
$$
이다. 따라서 $h$가 있으면 $g_U \circ (i_U)_* = h \circ (j_U)_* \circ (i_U)_* = h \circ (j_V)_* \circ (i_V)_* = g_V \circ (i_V)_*$이다. $h$가 하나뿐이라는 것은 (1)과 부분집합으로 생성한 부분군의 (7)에서 나온다. 이제 $g_U \circ (i_U)_* = g_V \circ (i_V)_*$라 하고 $h$를 만든다. $g_1 = g_U$, $g_2 = g_V$로 쓴다. $\delta$가 $x_0$에서의 닫힌 연속 경로이고 상이 $U \cap V$에 포함되면
$$
g_1([\delta]_1) = g_2([\delta]_2)
$$
이다. 이 등식을 (★)이라 하자. 두 변은 $U \cap V$에서의 $\delta$의 경로류를 $g_U \circ (i_U)_*$와 $g_V \circ (i_V)_*$로 보낸 값이기 때문이다.

$\gamma$의 자료 $(N, c, \alpha)$의 **값**을 $G$의 원소
$$
\begin{aligned}
&v(N, c, \alpha) \\
&= g_{c_1}([\beta_1]_{c_1}) \cdots g_{c_N}([\beta_N]_{c_N})
\end{aligned}
$$
으로 정한다([[finite-product-in-a-group|군의 유한 곱]]).

*(a) $\alpha$를 바꾸기.* $(N, c, \alpha)$와 $(N, c, \alpha')$이 $\gamma$의 자료이면 값이 같다. 둘째 자료의 닫힌 연속 경로를 $\beta_i'$이라 하고, $0 \le i \le N$에 대하여 $\kappa_i = \alpha_i \ast \alpha_i'^-$라 하자. $\kappa_i$는 $x_0$에서의 닫힌 연속 경로이고, 상은 $i \ge 1$이면 $W_{c_i}$에, $i \le N - 1$이면 $W_{c_{i+1}}$에 포함된다. $W_{c_i}$에서
$$
\begin{aligned}
&[\beta_i]_{c_i}[\kappa_i]_{c_i} \\
&= [\alpha_{i-1}]_{c_i}[\gamma_i]_{c_i}[\alpha_i'^-]_{c_i} \\
&= [\kappa_{i-1}]_{c_i}[\beta_i']_{c_i}
\end{aligned}
$$
이다. $k_0$을 $G$의 항등원, $1 \le i \le N$이면 $k_i = g_{c_i}([\kappa_i]_{c_i})$라 하자. $1 \le i \le N - 1$이면 $k_i = g_{c_{i+1}}([\kappa_i]_{c_{i+1}})$이다. $c_i = c_{i+1}$이면 같은 식이고, $c_i \ne c_{i+1}$이면 $\kappa_i$의 상이 $U \cap V$에 포함되므로 (★)이기 때문이다. $\kappa_0 = o \ast o^-$의 경로류는 항등원이다. 따라서 $b_i = g_{c_i}([\beta_i]_{c_i})$, $b_i' = g_{c_i}([\beta_i']_{c_i})$로 두면 $1 \le i \le N$에서 $b_i k_i = k_{i-1} b_i'$이다. $m$에 대한 귀납으로 $b_1 \cdots b_m k_m = b_1' \cdots b_m'$을 얻는다. $m = N$이면 $\kappa_N = o \ast o^-$이므로 $k_N$은 항등원이고, 두 값이 같다.

*(b) 이름표를 바꾸기.* $(N, c, \alpha)$와 $(N, c', \alpha')$이 $\gamma$의 자료이면 값이 같다. $1 \le i \le N - 1$에 대하여
$$
\begin{aligned}
D_i = {}&W_{c_i} \cap W_{c_{i+1}} \\
&\cap W_{c_i'} \cap W_{c_{i+1}'}
\end{aligned}
$$
은 $U$, $V$, $U \cap V$ 가운데 하나이므로 경로연결이고, $x_0$과 $\gamma(\tfrac{i}{N})$을 원소로 갖는다. 앞에서와 같이 유한 개의 존재를 하나의 열로 모으기의 (1)에 의해 $x_0$에서 $\gamma(\tfrac{i}{N})$으로 가고 상이 $D_i$에 포함되는 연속 경로의 열 $\alpha_1'', \dots, \alpha_{N-1}''$이 있다. $\alpha_0'' = \alpha_N'' = o$로 두면 $(N, c, \alpha'')$과 $(N, c', \alpha'')$은 둘 다 $\gamma$의 자료이다. (a)에 의해 이 둘의 값이 같음을 보이면 된다. 두 자료의 닫힌 연속 경로는 같은 $\beta_i''$이다. $c_i = c_i'$이면 $i$번째 인수가 같다. $c_i \ne c_i'$이면 $\beta_i''$의 상은 $W_{c_i} \cap W_{c_i'} = U \cap V$에 포함되므로 (★)에 의해 $i$번째 인수가 같다.

*(c) 더 잘게 자르기.* $(N, c, \alpha)$가 $\gamma$의 자료이고 $M$이 자연수이면, 첫 성분이 $NM$이고 값이 같은 $\gamma$의 자료가 있다. $1 \le i \le N$, $1 \le m \le M$에 대하여 $\tilde c_{(i-1)M+m} = c_i$로 둔다. $(i - 1)M + m$번째 조각은 $[\tfrac{i-1}{N}, \tfrac{i}{N}]$에 포함되므로 $\tilde c$는 이름표의 조건을 만족한다. $0 \le i \le N$이면 $\tilde\alpha_{iM} = \alpha_i$로 두고, $1 \le m \le M - 1$이면 $\tilde\alpha_{(i-1)M+m}$을 $x_0$에서 $\gamma\bigl(\tfrac{(i-1)M+m}{NM}\bigr)$으로 가고 상이 $W_{c_i}$에 포함되는 연속 경로로 잡는다. $W_{c_i}$가 경로연결이므로 이런 것이 있고, 모두 $N(M - 1)$개이므로 앞에서와 같이 하나의 열로 모을 수 있다. 새 자료의 $(i - 1)M + 1$번째부터 $iM$번째까지의 인수의 곱은 $W_{c_i}$에서의 경로류의 곱을 $g_{c_i}$로 보낸 것이다. 그 경로류의 곱은 (1)의 증명과 같은 계산으로 $[\alpha_{i-1}]_{c_i}[\gamma_i]_{c_i}[\alpha_i^-]_{c_i} = [\beta_i]_{c_i}$이다. 따라서 군의 유한 곱의 (3)에 의해 두 값이 같다.

*(d) $\gamma$에만 따르는 값.* $(N, c, \alpha)$와 $(N', c', \alpha')$이 $\gamma$의 자료이면, (c)에 의해 첫 성분이 $NN'$인 두 자료로 바꿀 수 있고, (b)에 의해 그 값이 같다. 따라서 $\gamma$의 모든 자료의 값은 같다. 이 값을 $h_0(\gamma)$로 쓴다.

*(e) 경로 호모토피.* $\gamma$와 $\delta$가 $x_0$에서의 $X$의 닫힌 연속 경로이고 $F : [0, 1] \times [0, 1] \to X$가 $\gamma$에서 $\delta$로의 경로 호모토피이면 $h_0(\gamma) = h_0(\delta)$이다. $[0, 1] \times [0, 1]$에 최대 거리를 주면 그 거리위상은 곱위상이고([[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)) 콤팩트이다([[product-of-compact-spaces|튜브 보조정리와 두 콤팩트 공간의 곱]]의 (2)). 열린 덮개 $\{F^{-1}(U), F^{-1}(V)\}$의 르베그 수 $\delta_0$과 $\tfrac{1}{N} < \delta_0$인 자연수 $N$을 잡는다. $1 \le i, j \le N$에 대하여
$$
K_{i,j} = \bigl[\tfrac{i-1}{N}, \tfrac{i}{N}\bigr] \times \bigl[\tfrac{j-1}{N}, \tfrac{j}{N}\bigr]
$$
은 점 $(\tfrac{i-1}{N}, \tfrac{j-1}{N})$을 중심으로 하고 반지름이 $\delta_0$인 열린 공에 포함되므로, $F(K_{i,j})$는 $U$나 $V$에 포함된다. $t \in [0, 1]$에 대하여 $s$에서의 값이 $F(s, t)$인 닫힌 연속 경로를 $F_t$로 쓴다(경로 호모토피와 경로류의 (1)). $F_0 = \gamma$, $F_1 = \delta$이므로, $1 \le j \le N$인 모든 $j$에서 $a = \tfrac{j-1}{N}$, $b = \tfrac{j}{N}$에 대하여 $h_0(F_a) = h_0(F_b)$임을 보이면 된다.

$F(K_{i,j}) \subseteq U$이면 $c_i = 1$, 아니면 $c_i = 2$로 둔다. 그러면 $F(K_{i,j}) \subseteq W_{c_i}$이고, $c_1, \dots, c_N$은 $F_a$에도 $F_b$에도 이름표의 조건을 만족한다. 앞에서와 같이 $(N, c, \alpha)$가 $F_a$의 자료인 $\alpha$를 잡는다. $0 \le i \le N$에 대하여 $s$에서의 값이 $F(\tfrac{i}{N}, (1 - s)a + sb)$인 연속 경로를 $\theta_i$로 쓴다. $\theta_i$는 $F_a(\tfrac{i}{N})$에서 $F_b(\tfrac{i}{N})$으로 가고, 상은 $i \ge 1$이면 $F(K_{i,j}) \subseteq W_{c_i}$에, $i \le N - 1$이면 $F(K_{i+1,j}) \subseteq W_{c_{i+1}}$에 포함된다. $\theta_0$과 $\theta_N$은 $o$이다. 그러므로 $1 \le i \le N - 1$에서 $\alpha_i' = \alpha_i \ast \theta_i$로, $\alpha_0' = \alpha_N' = o$로 두면 $(N, c, \alpha')$은 $F_b$의 자료이다. 모든 $0 \le i \le N$에서 $\alpha_i'$의 경로류는 $\alpha_i$와 $\theta_i$의 경로류의 곱이다.

$F_a$와 $F_b$의 $i$번째 부분 연속 경로를 각각 $\mu_i$, $\nu_i$라 하자. $\theta_{i-1} \ast \nu_i$와 $\mu_i \ast \theta_i$는 $K_{i,j}$의 두 연속 경로를 $F$와 합성한 것이다. 앞의 것은 왼쪽 변을 올라간 뒤 윗변을 따라가고, 뒤의 것은 아랫변을 따라간 뒤 오른쪽 변을 올라간다. 둘은 $K_{i,j}$에서 시작점과 끝점이 같으므로 준비 B와 경로 호모토피와 경로류의 (3)에 의해 $W_{c_i}$에서
$$
[\theta_{i-1}]_{c_i}[\nu_i]_{c_i} = [\mu_i]_{c_i}[\theta_i]_{c_i}
$$
이다. [[change-of-base-point|밑점 바꾸기]]의 (5)에 의해 $(\alpha_i \ast \theta_i)^- = \theta_i^- \ast \alpha_i^-$이므로, $F_b$의 자료의 $i$번째 닫힌 연속 경로의 경로류는
$$
\begin{aligned}
&[\alpha_{i-1}]_{c_i}[\theta_{i-1}]_{c_i}[\nu_i]_{c_i} \\
&\qquad [\theta_i^-]_{c_i}[\alpha_i^-]_{c_i} \\
&= [\alpha_{i-1}]_{c_i}[\mu_i]_{c_i}[\alpha_i^-]_{c_i}
\end{aligned}
$$
이고, 이것은 $F_a$의 자료의 $i$번째 닫힌 연속 경로의 경로류이다. 인수가 모두 같으므로 $h_0(F_a) = h_0(F_b)$이다.

*(f) $h$는 준동형이다.* (e)에 의해 $h([\gamma]) = h_0(\gamma)$인 함수 $h : \pi_1(X, x_0) \to G$가 있다. $\gamma$와 $\delta$가 $x_0$에서의 닫힌 연속 경로라 하자. (c)에 의해 첫 성분이 같은 $N$인 $\gamma$의 자료 $(N, c, \alpha)$와 $\delta$의 자료 $(N, d, \omega)$를 잡을 수 있다. $\gamma \ast \delta$를 $2N$등분하면 처음 $N$개의 부분 연속 경로는 $\gamma_1, \dots, \gamma_N$이고 나머지는 $\delta_1, \dots, \delta_N$이며, $\tfrac{N}{2N}$에서의 값은 $x_0$이다. 따라서 이름표 $c_1, \dots, c_N, d_1, \dots, d_N$과 연속 경로 $\alpha_0, \dots, \alpha_N, \omega_1, \dots, \omega_N$은 $\gamma \ast \delta$의 자료이다. $\alpha_N = \omega_0 = o$이고 $o$의 상 $\{x_0\}$은 $U \cap V$에 포함되기 때문이다. 그 값은 두 값의 곱이므로 $h([\gamma][\delta]) = h([\gamma])h([\delta])$이다.

*(g) $h$의 값.* $\gamma$의 상이 $U$에 포함되면 $N = 1$, $c_1 = 1$, $\alpha_0 = \alpha_1 = o$는 $\gamma$의 자료이고 그 값은 $g_1([(o \ast \gamma) \ast o^-]_1) = g_U([\gamma]_1)$이다. 곧 $h \circ (j_U)_* = g_U$이다. 상이 $V$에 포함되면 $c_1 = 2$로 두어 $h \circ (j_V)_* = g_V$를 얻는다.

**(3)의 증명.** 등식은 (2)의 증명에서 보였다. (2)에 의해 군 $\pi_1(X, x_0)$과 두 준동형 $(j_U)_*$, $(j_V)_*$는 융합곱 (3)의 (가)를 만족한다. 따라서 (나)가 성립한다.

**(4)의 증명.** $q : P \amalg Q \to P \amalg_C Q$를 표준 준동형이라 하고 (3)의 동형사상을 $\Phi$라 하자. $\Phi \circ q$는 $j_P$, $j_Q$와 합성하면 $(j_U)_*$, $(j_V)_*$가 되므로 자유곱의 (2)의 유일성에 의해 (4)의 합친 준동형이다. $q$는 전사이고 $\Phi$는 동형사상이므로 이 준동형은 전사이고 핵은 $q$의 핵이다. 이것은 융합곱 (5)에 의해 진술의 정규닫힘이다.

**(5)와 (6)의 증명.** (5)는 융합곱 (9)의 함수를 동형사상 $\Phi$와 합성한 것이다. $\Phi$가 동형사상이므로 [[group-presentation|생성원과 관계로 정한 군]]의 (6)의 (ii)의 두 조건은 합성한 뒤에도 성립한다. (6)은 융합곱 (10)과 $\Phi$에서 나온다.

**(7)의 증명.** $i$, $-i$, $1$, $-1$은 $\mathbb{T}$의 원소이다(원 $\mathbb{T}$의 매개화의 (1)). [[exponential-covering-of-circle|e 는 피복 사상이다]]의 기호로 $U = U_{-i}$, $V = U_i$이고, 그 항목의 (1)의 (i)에 의해 둘은 $\mathbb{T}$의 열린집합이다. $i \ne -i$이므로 $U \cup V = \mathbb{T}$이고 $1 \in U \cap V$이다. $z \in \mathbb{T}$이면 $e(t) = z$인 실수 $t$가 있으므로([[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (iii)), 그 항목의 (1)의 (ii)에 의해 $U_z$는 열린구간과 위상동형이고, 단일연결 공간의 (4)의 (iii)과 (3)에 의해 단일연결이다.

$U \cap V$가 경로연결이라 하자. $1$에서 $-1$로 가고 상이 $U \cap V$에 포함되는 연속 경로 $\gamma$가 있다. $-\operatorname{Re} \gamma(s)$는 $s$에 대하여 연속이고([[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)) $s = 0$에서 $-1$, $s = 1$에서 $1$이다. $[0, 1]$은 경로연결이고 따라서 연결이므로([[path-connected-space|경로연결 공간]]의 (3)) [[intermediate-value-theorem-for-connected-spaces|연결공간에서의 사잇값 정리]]의 (1)에 의해 $\operatorname{Re} \gamma(s) = 0$인 $s$가 있다. $\gamma(s) \in \mathbb{T}$이므로 $(\operatorname{Im} \gamma(s))^2 = 1$이고 $\gamma(s)$는 $i$나 $-i$이다. 이것은 $\gamma(s) \in U \cap V$에 어긋난다. 끝으로 $\pi_1(U, 1)$과 $\pi_1(V, 1)$의 원소는 하나뿐이므로 (1)의 두 상의 합집합은 항등원만으로 이루어지고 자명한 부분군을 생성한다. [[fundamental-group-of-circle|원의 기본군]]의 (6)에 의해 $\pi_1(\mathbb{T}, 1)$은 무한군이므로 (1)의 결론은 성립하지 않는다.
:::

:::remark[세 가정이 쓰인 자리]
$U$와 $V$가 열린집합이라는 것은 $\gamma^{-1}(U)$, $\gamma^{-1}(V)$와 $F^{-1}(U)$, $F^{-1}(V)$가 열린 덮개가 되어 르베그 수를 잡는 데 씁니다. $U$와 $V$의 경로연결은 이웃한 두 조각의 이름표가 같을 때 자른 점과 $x_0$을 그 집합 안에서 잇는 데 씁니다. $U \cap V$의 경로연결은 두 이름표가 다를 때와, (b)에서 두 이름표에 함께 맞는 경로를 잡을 때 씁니다.
:::

## 예시와 반례

:::example[구멍을 메우면 사라지는 경로]
$X = \mathbb{C}$, $U = \mathbb{C} - \{0\}$이고 $V$가 $0$을 중심으로 하고 반지름이 $2$인 열린 공이라 합시다. $U \cap V$는 $V$에서 $0$을 뺀 집합이고, 세 집합은 모두 경로연결입니다. 밑점을 $1$로 잡습니다. $\pi_1(U, 1)$은 원을 한 바퀴 도는 $\eta_1$의 경로류로 생성되는 무한 순환군이고([[punctured-plane-not-simply-connected|원점을 뺀 복소평면의 기본군]]의 (1)), $V$는 단일연결이므로 $Q$는 자명군입니다.

$\eta_1$의 상은 $\mathbb{T} \subseteq U \cap V$이므로 $\eta_1$은 $U \cap V$의 닫힌 연속 경로이기도 합니다. 그 류를 $c$라 하면 $(i_U)_*(c)$는 $P$의 생성원이고 $(i_V)_*(c)$는 항등원입니다. (4)에 의해 $\pi_1(\mathbb{C}, 1)$에서 $P$의 생성원은 항등원이 되고, 결과는 자명군입니다. $\mathbb{C}$가 단일연결이라는 사실과 맞습니다. 여기서 $(i_V)_*$는 단사가 아니고, $(j_U)_*$도 단사가 아닙니다.
:::

:::example[한 조각이 전체인 경우]
$U = X$이고 $V$가 $x_0$을 원소로 갖는 경로연결 열린집합이라 합시다. $U \cap V = V$이므로 $(i_V)_*$는 항등함수이고 $(j_U)_*$도 항등함수입니다. (3)은 $P \amalg_Q Q \cong P$라는 말이 되고, 이것은 [[amalgamated-product|융합곱]]의 (7)의 (ii)에서 $\beta$가 동형사상인 경우입니다. 새로 알게 되는 것은 없지만, $V$의 기본군이 얼마나 복잡하든 $X$의 기본군에 아무것도 더하지 않는다는 것을 볼 수 있습니다.
:::

:::counterexample[원을 열린집합이 아닌 두 호로 나누기]
$U' = \{e(t) : 0 \le t < \tfrac{1}{2}\}$, $V' = \{e(t) : \tfrac{1}{2} \le t \le 1\}$이라 합시다. $e(0) = e(1) = 1$이므로 $U' \cap V' = \{1\}$이고, $U' \cup V' = \mathbb{T}$입니다. 두 집합은 각각 $[0, \tfrac{1}{2})$과 $[\tfrac{1}{2}, 1]$에 위상동형이므로 단일연결이고, 교집합은 한 점이라 경로연결입니다. 그래도 $\pi_1(\mathbb{T}, 1) \cong \mathbb{Z}$이므로 (1)의 결론은 거짓입니다. 깨진 가정은 열린집합이라는 것 하나입니다. $\eta_1$을 아무리 잘게 등분해도 $e(\tfrac{1}{2}) = -1$의 바로 앞과 뒤를 함께 지나는 조각이 있으면 그 조각은 $U'$에도 $V'$에도 들지 않고, 등분점이 $\tfrac{1}{2}$이면 앞 조각의 끝점 $-1$이 $U'$에 들지 않습니다.
:::

## 확인 질문

:::check[원을 단일연결인 열린집합 둘로 덮고 그 교집합을 경로연결로 할 수 있는가?]
할 수 없습니다. $\mathbb{T} = U \cup V$이고 $U$, $V$가 단일연결인 열린집합이며 $U \cap V$가 경로연결이라 합시다. $U \cap V = \emptyset$이면 $\mathbb{T}$가 연결이므로 둘 가운데 하나가 $\mathbb{T}$ 전체인데, $\mathbb{T}$는 단일연결이 아닙니다. $U \cap V$에 점 $x_0$이 있으면 (1)에 의해 $\pi_1(\mathbb{T}, x_0)$이 자명군이 되어야 하지만, 이 군은 $\mathbb{Z}$와 동형입니다.
:::

:::check[$P$가 $a$로, $Q$가 $b$로, $C$가 $c$로 생성되는 무한 순환군이고 $(i_U)_*(c) = a^4$, $(i_V)_*(c)$가 항등원이면 $\pi_1(X, x_0)$은 어떤 군인가?]
(5)에서 $S_1 = \{a\}$, $S_2 = \{b\}$, $R_1 = R_2 = \emptyset$, $C_0 = \{c\}$이고 $\mu(c) = a^4$, $\nu(c)$는 항등원입니다. 표시는 $\langle a, b \mid a^4 \rangle$이고, [[free-product-of-groups|자유곱]]의 (7)에 의해 이것은 $\mathbb{Z}_4 \amalg \mathbb{Z}$의 표시입니다. $a$의 위수는 $4$가 되고 $b$의 위수는 여전히 무한합니다.
:::
