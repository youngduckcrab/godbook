---
title: 카프–립턴 정리
title_en: Karp–Lipton Theorem
aliases: [카프-립턴 정리, 카프 립턴 정리, NP 와 다항식 크기의 회로, Karp-Lipton theorem, Karp-Lipton collapse]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q06"]
level: undergrad
proof: full
summary: 0과 1 위의 NP 언어가 모두 다항식 크기의 회로를 가지면 다항 위계는 둘째 단으로 무너진다. 회로 대신 짧은 조언을 추측하고, 조언이 맞는지 확인하는 대신 조언으로 찾은 할당이 식을 만족하는지 확인한다. 뒤집어 말하면, 다항 위계가 둘째 단으로 무너지지 않을 때 NP 완전 언어에는 다항식 크기의 회로가 없다.
requires: [polynomial-size-circuits, polynomial-hierarchy, collapse-of-the-polynomial-hierarchy, search-and-decision-for-sat, cook-levin-theorem, cnf-formula, np-complete-language, polynomial-time-reduction, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, time-and-space-of-a-turing-machine, turing-machine, formal-language]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Computability/Complexity/Classes/PH/KarpLipton.lean:148 (PiP_two_subset_SigmaP_two_of_SAT), 196 (PiP_two_eq_SigmaP_two_of_SAT), 207 (PH_eq_SigmaP_two_of_SAT), 215 (PH_eq_SigmaP_two_of_NP_subset_PPoly), 406 (NP_subset_PPolyOn_iff_SAT); Complexity/Computability/Complexity/Classes/NP/SelfReduction.lean:242 (verifier_search)"
    checked: original
    note: "증명의 뼈대가 같다. 출처는 회로들을 같은 길이로 채워 이어 붙인 단어를 추측하고, 이 항목은 다항식 크기의 회로와 P/poly 의 (3)의 조언들을 구분 글자로 끝맺은 목록을 추측한다. 출처는 모든 부호화에 대한 말로 진술하고, 이 항목은 0과 1 위의 언어에 대한 말로 진술한다. 출처는 같은 가정에서 다항 위계의 모든 단이 다항식 크기의 회로를 갖는다는 것도 증명한다(399행 PH_subset_PPolyOn_of_NP_subset_PPoly)."
  - ref: barak-introduction-tcs
    loc: "lec_13_Cook_Levin.md:520 (#npcinclusionfig 의 그림 설명); lec_14_PvsNP.md:384–393 (Application: self improving algorithm for 3SAT); lec_11_running_time.md:1033 (Bibliographical notes)"
    checked: original
    note: "NP 완전 문제 하나가 P/poly 에 속하면 NP 가 P/poly 에 포함된다는 (1)의 내용을 그림 설명에서 증명 없이 말한다. lec_14 는 3SAT 을 푸는 작은 회로가 있는지를 회로에 대한 있다로 시작하는 한정 기호의 문장으로 적는데, (3)의 증명에서 SAT 의 조언을 먼저 추측하는 것과 같은 발상이다. lec_11 은 P/poly 를 조언으로 보는 것이 카프와 립턴에게서 왔다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{P/poly}$는 [[polynomial-size-circuits|다항식 크기의 회로와 P/poly]], $\Sigma_2^{\mathrm{p}}$, $\Pi_2^{\mathrm{p}}$, $\mathsf{PH}$는 [[polynomial-hierarchy|다항 위계]], $\mathrm{SAT} \subseteq U^*$는 [[cnf-formula|논리곱 표준형과 그 부호]], NP 완전은 [[np-complete-language|NP 완전 언어]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], 수, 입력 알파벳, 다항식으로 유계는 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다. $m \ge 1$과 $\varphi : U^* \to \{0, 1\}^*$는 $U$의 글자를 $\{0, 1\}$ 위의 길이 $m$인 서로 다른 단어로 옮기는 [[polynomial-time-reduction|다항 시간 환원]]의 (6)의 준동형이고, 하나를 정해 둔다.

$\mathsf{P/poly}$의 원소는 $\{0, 1\}$ 위의 언어뿐이다. 그래서 이 항목에서 $\mathsf{NP} \subseteq \mathsf{P/poly}$는 "$L \subseteq \{0, 1\}^*$이고 $L \in \mathsf{NP}$인 모든 $L$이 $\mathsf{P/poly}$에 속한다"는 말로 쓴다.

$E$가 입력 알파벳, $D \subseteq E^* \times U^*$가 $\mathsf{P}$에 속하는 관계, $N$이 수라 하자. $E^*$의 원소를 이 항목에서도 **조언**이라 부르며, 이렇게 부를 때 옳은지는 따지지 않는다. $e \in E^*$가 ($D$에 대하여) **길이 $N$까지 옳다**는 것은, $|q| \le N$인 모든 $q \in U^*$에서 "$D(e, q)$인 것은 정확히 $q \in \mathrm{SAT}$일 때이다"가 성립한다는 것이다.

다음이 성립한다.

1. (한 언어로 확인하기) $K \subseteq \{0, 1\}^*$이 NP 완전이면, $\mathsf{NP} \subseteq \mathsf{P/poly}$인 것은 정확히 $K \in \mathsf{P/poly}$일 때이다. $\varphi(\mathrm{SAT})$는 이런 $K$이다.
2. ($\mathrm{SAT}$의 조언) $\mathsf{NP} \subseteq \mathsf{P/poly}$인 것은 정확히, 입력 알파벳 $E$, $\mathsf{P}$에 속하는 $D \subseteq E^* \times U^*$, 다항식으로 유계인 함수 $p$가 있어, 모든 수 $N$에 대하여 $|e| \le p(N)$이고 길이 $N$까지 옳은 $e \in E^*$가 있을 때이다.
3. (카프–립턴 정리) $\mathsf{NP} \subseteq \mathsf{P/poly}$이면 $\Pi_2^{\mathrm{p}} \subseteq \Sigma_2^{\mathrm{p}}$이고
   $$
   \mathsf{PH} = \Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}
   $$
   이다.
4. (뒤집어 말하기)
   - (i) $\mathsf{PH} \ne \Sigma_2^{\mathrm{p}}$이면, NP 완전인 모든 $K \subseteq \{0, 1\}^*$은 $\mathsf{P/poly}$에 속하지 않는다. 특히 $\varphi(\mathrm{SAT})$는 다항식 크기의 회로를 갖지 않는다.
   - (ii) $\mathsf{NP} \subseteq \mathsf{P/poly}$가 아니면 $\mathsf{P} \ne \mathsf{NP}$이다.

$\mathsf{NP} \subseteq \mathsf{P/poly}$인지는 알려지지 않았고, $\mathsf{PH} = \Sigma_2^{\mathrm{p}}$인지도 알려지지 않았다.
:::

:::english
$\mathsf{P/poly}$ is as in "polynomial-size circuits and P/poly"; $\Sigma_2^{\mathrm{p}}$, $\Pi_2^{\mathrm{p}}$ and $\mathsf{PH}$ as in "the polynomial hierarchy"; $\mathrm{SAT} \subseteq U^*$ as in "conjunctive normal forms and their codes"; NP-completeness as in "NP-complete languages"; $\mathsf{NP}$ as in "certificates and NP"; $\mathsf{P}$ as in "polynomial-time functions"; numbers, input alphabets and polynomially bounded functions as in "time and space of a Turing machine"; words and languages as in "languages and operations on languages". $m \ge 1$ and $\varphi : U^* \to \{0, 1\}^*$ are as in item (6) of "polynomial-time reductions": $\varphi$ is the homomorphism that sends the letters of $U$ to distinct words of length $m$ over $\{0, 1\}$. We fix one such $\varphi$.

The elements of $\mathsf{P/poly}$ are languages over $\{0, 1\}$ only. In this entry, therefore, $\mathsf{NP} \subseteq \mathsf{P/poly}$ means "every $L \subseteq \{0, 1\}^*$ with $L \in \mathsf{NP}$ belongs to $\mathsf{P/poly}$".

Let $E$ be an input alphabet, $D \subseteq E^* \times U^*$ a relation in $\mathsf{P}$ and $N$ a number. In this entry the elements of $E^*$ are also called **advice**, whether or not they are correct. We say that $e \in E^*$ is **correct up to length $N$** (with respect to $D$) if for every $q \in U^*$ with $|q| \le N$ we have $D(e, q)$ if and only if $q \in \mathrm{SAT}$.

The following hold.

1. (Checking one language) If $K \subseteq \{0, 1\}^*$ is NP-complete, then $\mathsf{NP} \subseteq \mathsf{P/poly}$ if and only if $K \in \mathsf{P/poly}$. $\varphi(\mathrm{SAT})$ is such a $K$.
2. (Advice for $\mathrm{SAT}$) $\mathsf{NP} \subseteq \mathsf{P/poly}$ if and only if there are an input alphabet $E$, a relation $D \subseteq E^* \times U^*$ in $\mathsf{P}$ and a polynomially bounded function $p$ such that for every number $N$ there is $e \in E^*$ with $|e| \le p(N)$ that is correct up to length $N$.
3. (Karp–Lipton theorem) If $\mathsf{NP} \subseteq \mathsf{P/poly}$, then $\Pi_2^{\mathrm{p}} \subseteq \Sigma_2^{\mathrm{p}}$ and
   $$
   \mathsf{PH} = \Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}.
   $$
4. (Contrapositive forms)
   - (i) If $\mathsf{PH} \ne \Sigma_2^{\mathrm{p}}$, then no NP-complete $K \subseteq \{0, 1\}^*$ belongs to $\mathsf{P/poly}$. In particular $\varphi(\mathrm{SAT})$ does not have polynomial-size circuits.
   - (ii) If $\mathsf{NP} \subseteq \mathsf{P/poly}$ fails, then $\mathsf{P} \ne \mathsf{NP}$.

It is not known whether $\mathsf{NP} \subseteq \mathsf{P/poly}$, and it is not known whether $\mathsf{PH} = \Sigma_2^{\mathrm{p}}$.
:::

## 직관

어떤 사람이 시험을 앞두고 풀이 책을 한 권 써 냅니다. 책을 낸 뒤에 출제자가 문제를 고릅니다. 문제는 모두 "이 식을 만족하는 할당을 찾아라" 꼴이고, 책은 할당을 찾아가는 갈림길마다 어느 쪽으로 갈지 알려 줍니다. 출제자가 어떤 문제를 골라도 책대로 해서 할당을 찾을 수 있다면 책을 쓴 사람이 이깁니다.

채점하는 사람은 책이 옳은 책인지 따로 살필 필요가 있을까요? 없습니다. 찾은 할당을 식에 넣어 보면 됩니다. 엉터리 책으로도 할당을 찾았다면, 그 식은 어쨌든 만족가능합니다. 엉터리 책은 있는 할당을 놓칠 수는 있어도 없는 할당을 만들어 내지는 못합니다. [[search-and-decision-for-sat|만족시키는 할당 찾기]]의 (2)가 바로 이 말입니다.

이제 $\Pi_2^{\mathrm{p}}$의 물음 "모든 $y$마다 어떤 $z$가 있어 …"를 봅시다. $x$와 $y$를 정하면 안쪽의 "어떤 $z$가 있어 …"는 $\mathsf{NP}$의 물음이고, 쿡–레빈 정리에 의해 식 하나가 만족가능한지를 묻는 것과 같습니다. 이 식이 출제자가 고르는 문제입니다. 그러면 물음 전체는 "어떤 책이 있어, 모든 $y$마다 책대로 해서 찾은 할당이 식을 만족한다"로 바뀝니다. "있다"가 앞으로 나왔으므로 $\Sigma_2^{\mathrm{p}}$의 물음입니다.

가정 $\mathsf{NP} \subseteq \mathsf{P/poly}$는 옳은 책이 짧다는 것을 보장합니다. 필요한 답은 지수만큼 많은 식에 대한 것이지만, 길이마다 조언 하나면 그 길이의 식을 모두 다룰 수 있습니다. 그래서 책은 다항식 이하의 길이로 쓸 수 있고, $y$를 보기 전에 $x$의 길이만 알고 써 낼 수 있습니다. 이 두 가지가 모두 필요합니다. 책을 어떻게 찾는지는 묻지 않습니다. "있다"가 대신 찾아 주기 때문입니다.

이 정리는 $\mathsf{P} \ne \mathsf{NP}$보다 센 주장을 믿을 까닭을 줍니다. NP 완전 언어에 빠른 알고리즘이 없을 뿐 아니라 길이마다 따로 만든 작은 회로조차 없으리라는 주장입니다. 그런 회로가 있다면 다항 위계가 둘째 단에서 멈춘다는 것을 이 정리가 말해 줍니다. 그래서 다항 위계가 그렇게 멈추지 않으리라고 믿는 사람은 작은 회로도 없으리라고 믿어야 합니다. 다항 위계가 멈추지 않는다는 것도 증명되지 않았으므로, 이것은 조건이 붙은 결론입니다.

## 증명

:::idea
"모든 $y$마다 $z$가 있다"에서 안쪽을 $\mathrm{SAT}$의 물음으로 바꾼다. $\mathrm{SAT}$의 조언 $e$를 $y$보다 먼저 추측하고, $e$로 한 변수씩 정해 얻은 할당이 식을 만족하는지 본다. $e$가 옳으면 만족가능한 식은 모두 통과하고, $e$가 틀려도 만족 불가능한 식은 통과하지 못한다.
:::

:::hint[조언 여러 개를 하나로]
길이마다 조언이 하나씩 있다. 길이가 $N$ 이하인 모든 물음에 답하려면 무엇을 적어 두면 되는가?
:::

:::hint[믿지 않아도 되는 까닭]
$e$가 옳은지 확인하려면 모든 물음에서의 답을 보아야 할 것 같다. 확인하지 않고 $e$를 써도 "예"라는 답이 틀리지 않게 하려면 무엇을 함께 내놓게 하면 되는가?
:::

:::hint[길이 맞추기]
$y$의 길이는 $x$의 길이로 정해진다. 식의 길이, 물음의 길이, 조언의 길이를 차례로 $x$의 길이만으로 어림해 보자.
:::

:::proof
[[polynomial-size-circuits|다항식 크기의 회로와 P/poly]]의 번호는 "PP", [[polynomial-hierarchy|다항 위계]]의 번호는 "PH", [[search-and-decision-for-sat|만족시키는 할당 찾기]]의 번호는 "SD", [[np-complete-language|NP 완전 언어]]의 번호는 "NC", [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 번호는 "TS", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF"를 붙여 인용한다. 합성, 논리 연산, 대입은 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1)–(4)에 의하며 다시 적지 않는다. $\# = 2$는 [[turing-machine|튜링 기계]]의 글자이다.

**(1)** NP 완전의 정의에 의해 $K \in \mathsf{NP}$이므로 $\mathsf{NP} \subseteq \mathsf{P/poly}$이면 $K \in \mathsf{P/poly}$이다. 거꾸로 $K \in \mathsf{P/poly}$이고 $L \subseteq \{0, 1\}^*$, $L \in \mathsf{NP}$라 하자. $K$가 NP 어려움이므로 $\{0, 1\}$ 위의 언어 $L$은 $K$로 다항 시간에 환원된다. PP (4)에 의해 $L \in \mathsf{P/poly}$이다.

[[cook-levin-theorem|쿡–레빈 정리]]에 의해 $\mathrm{SAT}$는 NP 완전이다. $\mathsf{NP}$는 공집합이 아니고 [[polynomial-time-reduction|다항 시간 환원]]의 (4)에 의해 아래로 닫혀 있으므로, NC (6)에 의해 $\varphi(\mathrm{SAT})$도 NP 완전이다.

**(2)** (1)에 의해 $\mathsf{NP} \subseteq \mathsf{P/poly}$ 대신 $\varphi(\mathrm{SAT}) \in \mathsf{P/poly}$를 써도 된다. BF (5)의 (i)에 의해 $\varphi$는 단사이고 $|\varphi(q)| = m|q|$이다. 단사이므로 $q \in \mathrm{SAT}$인 것과 $\varphi(q) \in \varphi(\mathrm{SAT})$인 것은 같다.

*조언에서 $D$를 얻기.* $\varphi(\mathrm{SAT}) \in \mathsf{P/poly}$라 하자. PP (3)의 (iii)의 관계 $R$과 수 $C, d \ge 1$이 있다. $E = \{0, 1, \#\}$로 두고
$$
\begin{aligned}
&D(e, q)\text{를 } R(\varphi(q), \\
&\quad \operatorname{item}_\#(e, 1^{|q| + 1}))
\end{aligned}
$$
로 정한다. $\operatorname{item}_\#$은 [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 (1)의 (iii)의 것이고, 모든 $e \in E^*$에서 값이 $\{0, 1\}^*$의 원소로 정해진다. $\varphi$와 $1^{|q|+1}$은 BF (1)의 (iii)과 BF (2)의 (i)에 의해 $\mathsf{FP}$의 원소이므로 $D \in \mathsf{P}$이다.

수 $N$에 대하여, $0 \le j \le N$마다 $\varphi(\mathrm{SAT})$의 길이 $mj$의 조언 가운데 길이가 $C(mj)^d + C$이고 PP의 사전순으로 가장 앞인 것을 $a_j$라 하고
$$
e = [a_0, a_1, \dots, a_N]_\#
$$
로 둔다. $q \in U^*$이고 $j = |q| \le N$이면 $e$의 $j + 1$번째 항은 $a_j$이고 $|\varphi(q)| = mj$이다. 따라서 $D(e, q)$는 $R(\varphi(q), a_j)$이고, 이것은 $\varphi(q) \in \varphi(\mathrm{SAT})$, 곧 $q \in \mathrm{SAT}$와 같다. 그러므로 $e$는 길이 $N$까지 옳다. TS (2)의 (iv)의 끝에 의해 $C(mj)^d + C \le C(mN)^d + C$이므로
$$
\begin{aligned}
|e| \le p(N) = {}&(N + 1) \\
&\cdot (C(mN)^d + C + 1)
\end{aligned}
$$
이고, TS (2)의 (i), (ii)에 의해 $p$는 다항식으로 유계이다.

*$D$에서 조언을 얻기.* 이런 $E$, $D$, $p$가 있다고 하자. $x \in \{0, 1\}^*$, $a \in E^*$에 대하여 $R'(x, a)$를 "$x \in \varphi(U^*)$이고 $D(a, \operatorname{unblock}_\varphi(x))$이다"로 정하면, BF (5)의 (ii)에 의해 $R' \in \mathsf{P}$이다. 수 $n$에 대하여 $|a| \le p(n)$이고 길이 $n$까지 옳은 $a$를 잡는다. $x \in \{0, 1\}^n$이라 하자. $x \notin \varphi(U^*)$이면 $x \notin \varphi(\mathrm{SAT})$이고 $R'(x, a)$도 아니다. $x = \varphi(q)$이면 $\operatorname{unblock}_\varphi(x) = q$이고 $m \ge 1$이므로 $|q| \le n$이다. 따라서 $R'(x, a)$인 것은 $q \in \mathrm{SAT}$인 것, 곧 $x \in \varphi(\mathrm{SAT})$인 것과 같다. PP (3)의 (ii)에 의해 $\varphi(\mathrm{SAT}) \in \mathsf{P/poly}$이다.

**(3)** (2)의 $E$, $D$, $p$를 잡고, $L \in \Pi_2^{\mathrm{p}}$, $L \subseteq A^*$이고 $A$가 입력 알파벳이라 하자.

*안쪽을 $\mathrm{SAT}$로.* $A \cup \{0, 1\}$의 원소가 아닌 수 $c$를 하나 잡고 $B = A \cup \{0, 1, c\}$로 둔다. PH (9)의 (iii)을 $k = 1$로 쓰면, 수 $C_1$, $d_1$과 $\Sigma_1^{\mathrm{p}}$에 속하는 $J \subseteq B^*$가 있어, $k(n) = C_1 n^{d_1} + C_1$로 둘 때 모든 $x \in A^*$에서 다음이 성립한다. $x \in L$인 것은 정확히, $|y| = k(|x|)$인 모든 $y \in \{0, 1\}^*$에서 $\langle x, y \rangle_c \in J$일 때이다. PH (4)에 의해 $J \in \mathsf{NP}$이고 $\mathrm{SAT}$는 NP 완전이므로, $J$를 $\mathrm{SAT}$로 다항 시간에 환원하는 $f : B^* \to U^*$가 있다. $z_{x,y} = f(\langle x, y \rangle_c)$로 쓰면
$$
\begin{aligned}
&x \in L\text{인 것은 정확히, } |y| = k(|x|)\text{인} \\
&\text{모든 } y\text{에서 } z_{x,y} \in \mathrm{SAT}\text{일 때이다.}
\end{aligned}
$$

*길이.* [[polynomial-time-function|다항 시간 함수]]의 (1)에 의해 $C_2, d_2 \ge 1$인 $P(l) = C_2 l^{d_2} + C_2$가 있어 $|f(w)| \le P(|w|)$이다. $n = |x|$, $|y| = k(n)$이면 $|\langle x, y \rangle_c| = n + k(n) + 1$이므로
$$
\begin{aligned}
|z_{x,y}| &\le t(n), \\
t(n) &= P(n + k(n) + 1)
\end{aligned}
$$
이다. TS (2)의 (i)–(iii)에 의해 $p(t(n)^2)$은 $n$에 대한 다항식으로 유계인 함수이고, TS (2)의 (iv)에 의해 수 $C_3$, $d_3$이 있어 $s(n) = C_3 n^{d_3} + C_3$이 모든 $n$에서 $p(t(n)^2) \le s(n)$을 만족한다. $t$와 $s$는 $x$의 길이에만 달려 있다.

*관계.* $x \in A^*$, $e \in E^*$, $y \in \{0, 1\}^*$에 대하여 $V(x, e, y)$를 "$(e, z_{x,y})$가 $D$에 대하여 확인을 통과한다"로 정한다. 확인을 통과한다는 것은 SD의 것이고, 모든 $e$와 모든 $z_{x,y} \in U^*$에서 정해진다. SD (2)의 (i)과 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (8)의 (i)에 의해 $V \in \mathsf{P}$이다. 모든 $x \in A^*$에서 다음을 보인다.
$$
\begin{aligned}
&x \in L\text{인 것은 정확히, } |e| \le s(|x|)\text{인} \\
&\text{어떤 } e \in E^*\text{가 있어,} \\
&|y| = k(|x|)\text{인 모든 } y \in \{0, 1\}^*\text{에서} \\
&V(x, e, y)\text{일 때이다.}
\end{aligned}
$$

$x \in L$이고 $n = |x|$라 하자. (2)에 의해 $|e| \le p(t(n)^2) \le s(n)$이고 길이 $t(n)^2$까지 옳은 $e$가 있다. $|y| = k(n)$이면 $z_{x,y} \in \mathrm{SAT}$이므로 $z_{x,y}$는 만족가능한 CNF $C$의 부호이다. $|z_{x,y}|^2 \le t(n)^2$이므로 길이가 $|\langle C \rangle|^2$ 이하인 모든 $q \in U^*$에서 $D(e, q)$인 것은 정확히 $q \in \mathrm{SAT}$일 때이다. SD (2)의 (v)에 의해 $(e, z_{x,y})$는 확인을 통과한다. $e$는 $y$보다 먼저 $n$만으로 잡았으므로 모든 $y$에 같은 $e$를 썼다.

거꾸로 이런 $e$가 있다고 하자. $e$가 어느 길이까지 옳은지는 모른다. $|y| = k(|x|)$인 $y$마다 $(e, z_{x,y})$가 확인을 통과하므로, $z_{x,y}$는 어떤 CNF의 부호이고 SD (2)의 (iii)에 의해 그 CNF는 만족가능하다. 곧 모든 $y$에서 $z_{x,y} \in \mathrm{SAT}$이고 $x \in L$이다.

*결론.* PH (2)를 $k = 2$, $B_1 = E$, $B_2 = \{0, 1\}$로 쓴다. $D_1(x, e)$는 "$|e| \le s(|x|)$이다", $D_2(x, y)$는 "$|y| = k(|x|)$이다", 관계는 $V$이고, 길이의 상한은 $s(n) + k(n)$이다. BF (2)의 (iv)와 BF (4)의 (i)에 의해 $D_1$, $D_2$는 $\mathsf{P}$에 속한다. 따라서 $L \in \Sigma_2^{\mathrm{p}}$이다. $L$은 $\Pi_2^{\mathrm{p}}$의 아무 원소였으므로 $\Pi_2^{\mathrm{p}} \subseteq \Sigma_2^{\mathrm{p}}$이고, [[collapse-of-the-polynomial-hierarchy|다항 위계가 무너지는 경우]]의 (2)를 $k = 2$로 쓰면 $\mathsf{PH} = \Sigma_2^{\mathrm{p}} = \Pi_2^{\mathrm{p}}$이다.

**(4)** (i) NP 완전인 어떤 $K \subseteq \{0, 1\}^*$이 $\mathsf{P/poly}$에 속하면 (1)과 (3)에 의해 $\mathsf{PH} = \Sigma_2^{\mathrm{p}}$이다. $\varphi(\mathrm{SAT})$에 대한 말은 (1)과 $\mathsf{P/poly}$의 정의에서 나온다. (ii) $\mathsf{P} = \mathsf{NP}$이면, $L \subseteq \{0, 1\}^*$이고 $L \in \mathsf{NP}$인 $L$은 $\mathsf{P}$에 속하므로 PP (2)에 의해 $\mathsf{P/poly}$에 속한다.
:::

## 예시와 반례

:::example[옳은 조언과 틀린 조언]
절이 $(\mathtt{+}, 1)$ 하나인 CNF를 $C$, 절이 $(\mathtt{+}, 1)$과 $(\mathtt{-}, 1)$의 둘인 CNF를 $C'$이라 합시다. $C$는 만족가능하고 $C'$은 만족 불가능합니다. 둘 다 $m(C) = m(C') = 1$이므로 물음은 하나씩이고, $p_1$을 $0$으로 고정한 식 $C[0]$, $C'[0]$이 만족가능한지를 묻습니다. 옳은 답은 둘 다 "아니요"입니다. $e_1$에서는 $D$가 옳게 답하고, $e_2$에서는 늘 "예"라고 답한다고 합시다.

| 식 | 조언 | 물음의 답 | 찾은 단어 | 확인 |
|---|---|---|---|---|
| $C$ | $e_1$ | 아니요 | $1$ | 통과 |
| $C$ | $e_2$ | 예 | $0$ | 실패 |
| $C'$ | $e_1$ | 아니요 | $1$ | 실패 |
| $C'$ | $e_2$ | 예 | $0$ | 실패 |

틀린 조언 $e_2$는 만족가능한 $C$를 놓쳤습니다. 그러나 만족 불가능한 $C'$을 통과시키지는 못했습니다. (3)의 증명에서 앞의 실패는 해가 되지 않습니다. $x \in L$일 때 필요한 것은 모든 식을 통과시키는 조언이 하나 있다는 것뿐이기 때문입니다.
:::

:::example[길이 셈하기]
(3)의 증명의 길이를 작은 수로 따라가 봅시다. $k(n) = n + 1$, $P(l) = l + 1$이고, $m = 3$이며 길이 $j$인 물음의 조언 $a_j$의 길이가 $3j + 1$이라 합시다. $n = 3$이면 $|y| = 4$이고 묶은 단어의 길이는 $3 + 4 + 1 = 8$입니다. 식의 부호의 길이는 $t(3) = 9$ 이하이고, 물음의 길이는 $9^2 = 81$ 이하입니다. 그래서 조언은 $a_0, \dots, a_{81}$의 $82$개를 가져갑니다. 구분 글자까지 센 목록의 길이는
$$
\begin{aligned}
&2 + 5 + 8 + \cdots + 245 \\
&\quad = \frac{82 \cdot 247}{2} = 10127
\end{aligned}
$$
입니다. 증명의 상한 $p(81)$은 $82 \cdot 245 = 20090$입니다. $y$는 $16$개이지만 이 셈의 어디에도 $y$가 무엇인지는 나오지 않습니다.
:::

:::counterexample[찾은 할당을 확인하지 않는 경우]
$V(x, e, y)$를 "$D(e, z_{x,y})$이다"로 바꾸어, 조언이 "만족가능하다"고 답하는지만 보면 어떻게 될까요? (2)의 증명에서 만든 $D$를 조금 고쳐, $D'(e, q)$를 "$e = 1$이거나 $D(e, q)$이다"로 둡시다. 증명에서 만든 옳은 조언은 $\#$으로 끝나므로 $1$이 아니고, $D'$에 대해서도 옳습니다. 따라서 $D'$도 (2)의 조건을 만족합니다. 그런데 $e = 1$로 두면 $D'(e, z_{x,y})$가 모든 $y$에서 참입니다. 증명의 $p$는 값이 모두 $2$ 이상이므로 $s(n) \ge 1$이고, 길이가 $1$인 $e = 1$도 후보에 들어 있습니다. 바꾼 조건은 모든 $x$에서 성립하므로, $L \ne A^*$이면 $L$을 나타내지 못합니다.
:::

:::counterexample[조언이 y 에 따라 달라도 되는 경우]
한정 기호의 순서를 바꾸어 "$|y| = k(|x|)$인 모든 $y$마다, $|e| \le s(|x|)$이고 $V(x, e, y)$인 $e$가 있다"로 적어도 $x \in L$과 같은 말입니다. 증명의 두 방향이 그대로 성립하기 때문입니다. 하지만 이것은 다시 "모든"으로 시작하는 $\Pi_2^{\mathrm{p}}$ 꼴이므로 얻은 것이 없습니다. "있다"를 앞으로 옮길 수 있었던 것은 옳은 조언이 $y$가 아니라 길이에만 달려 있기 때문입니다.
:::

## 확인 질문

:::check[조언을 길이 $t(n)$까지만 옳은 것으로 잡으면 증명의 어디가 막히나요?]
$x \in L$에서 통과를 보이는 곳입니다. 물음은 식에 절을 붙인 것이므로 식보다 깁니다. 첫째 예시의 $C$는 부호가 $\mathtt{+}1\mathtt{,}\mathtt{;}$로 길이가 $4$이고, 물음 $\langle C[0] \rangle$은 길이가 $8$입니다. 길이 $4$까지만 옳은 조언은 이 물음에 "예"라고 틀리게 답할 수 있고, 그러면 만족가능한 $C$가 통과하지 못합니다. 반대 방향은 조언이 옳은지와 상관없으므로 그대로 성립합니다.
:::

:::check[같은 방법으로, $\mathsf{NP} \subseteq \mathsf{P/poly}$이면 $\mathsf{coNP} \subseteq \mathsf{NP}$라고 증명할 수 있나요?]
이 방법으로는 안 됩니다. 식이 만족 불가능하다는 것을 보이려고 조언 $e$를 추측해 "확인을 통과하지 못한다"를 본다고 합시다. 첫째 예시의 $e_2$처럼 틀린 조언은 만족가능한 $C$도 통과시키지 못합니다. 그래서 통과하지 못했다는 것은 만족 불가능하다는 증거가 되지 않습니다. 조언을 확인하지 않아도 되는 것은 "만족가능하다"는 답 쪽뿐입니다.
:::

:::check[$1^N$을 길이 $N$까지 옳은 조언으로 보내는 함수가 $\mathsf{FP}$에 있으면 무엇을 더 말할 수 있나요?]
$\mathsf{P} = \mathsf{NP}$입니다. 그 함수를 $g$라 하면 $q \in \mathrm{SAT}$인 것은 정확히 $D(g(1^{|q|}), q)$일 때이므로 $\mathrm{SAT} \in \mathsf{P}$이고, [[cook-levin-theorem|쿡–레빈 정리]]의 (5)를 쓰면 됩니다. $\mathsf{NP} \subseteq \mathsf{P/poly}$라는 가정은 조언이 있다는 것만 말하고 이런 $g$가 있다는 것은 말하지 않습니다.
:::
