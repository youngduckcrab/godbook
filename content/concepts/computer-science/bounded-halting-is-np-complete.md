---
title: 시계가 달린 정지 문제의 NP 완전성
title_en: NP-Completeness of the Bounded Halting Problem
aliases: [시계가 달린 정지 문제, 유계 정지 문제, 제한된 정지 문제, bounded halting problem, bounded acceptance problem, existence of NP-complete languages]
kind: theorem
field: computer-science
msc: ["68Q15", "68Q17"]
level: undergrad
summary: 기계의 부호와 입력, 증명서의 길이, 걸음 수를 받아, 그 길이의 증명서 가운데 기계가 그 걸음 안에 수용하는 것이 있는지를 묻는 언어는 NP 완전이다. 따라서 NP 완전 언어가 실제로 있다. 증명서의 길이를 하나로 정해 두면 같은 물음이 다항 시간에 풀린다.
requires: [np-complete-language, polynomial-time-reduction, class-np, clocked-universal-function, code-of-a-turing-machine, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-function, time-and-space-of-a-turing-machine, turing-machine, formal-language]
proof: full
sources:
  - ref: barak-introduction-tcs
    loc: "lec_11_running_time.md:413–440 (#timeduniversalTM); lec_13_Cook_Levin.md:64 (#NP-def)"
    checked: original
    note: "걸음 수를 1 의 줄로 받아 기계를 그만큼만 흉내 내는 함수가 다항 시간에 계산된다는 정리와, 증명서의 길이를 정확히 정한 NP 의 정의이다. 이 항목의 증명은 이 둘을 합친 것이다."
  - ref: valentin-berechenbarkeit-und-komplexitaet
    loc: "02_komplexitaet.tex:1179 (NP-vollständige Sprache)"
    checked: original
    note: "관련된 정리이다. NP 완전 언어가 하나 있으면 단어 뒤에 글자를 다항식 개 붙여 비결정적으로 선형 시간에 풀리는 NP 완전 언어를 만든다. 이 항목의 환원도 입력 뒤에 1 을 다항식 개 붙인다."
  - ref: cutesurtr-theory-of-computation-notes
    loc: "theory-of-computation-notes.tex:19089 (연습문제)"
    checked: original
    note: "기계와 입력과 1 의 줄 t 개를 받아 t 걸음 안에 수용하는지 묻는 언어가 결정가능함을 보이라는 연습문제이다. (4)에서 증명서의 길이가 0 인 경우와 같은 물음이다."
  - ref: coq-library-complexity
    loc: "theories/NP/L/GenNP.v:13 (GenNP'), 29 (GenNP); theories/NP/L/GenNP_is_hard.v:10 (NPhard_GenNP); theories/NP/L/GenNPBool.v:6 (GenNPBool), 12 (NPhard_GenNPBool), 64 (inNP_GenNPBool); theories/NP/SAT/CookLevin/Subproblems/SingleTMGenNP.v:14 (SingleTMGenNP), 20 (FlatSingleTMGenNP)"
    checked: original
    note: "프로그램, 증명서의 크기의 상한, 1 의 줄로 적은 걸음 수를 받아, 그 상한 안의 증명서 가운데 프로그램이 그 걸음 안에 끝나는 것이 있는지 묻는 문제들이다. 걸음 수를 1 의 줄로 주는 것과, 입력을 프로그램에 넣어 NP 의 문제를 모두 환원하는 것이 이 항목과 같은 발상이다. GenNP 와 GenNPBool 의 프로그램은 튜링 기계가 아니라 람다 항이다. NP 어려움은 두 문제에서, NP 에 속한다는 것은 GenNPBool 에서 증명한다. SingleTMGenNP 는 한 테이프 기계와 입력을 따로 받아 BH 에 더 가깝다. 출처의 증명서는 크기가 상한 이하이고 BH 의 증명서는 길이가 정확히 m 이며, GenNP 와 SingleTMGenNP 는 수용이 아니라 멈추는지를 묻는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathsf{NP}$와 $\mathsf{coNP}$는 [[class-np|증명서와 NP]], NP 완전과 coNP 완전은 [[np-complete-language|NP 완전 언어]], $\le_{\mathrm{p}}$는 [[polynomial-time-reduction|다항 시간 환원]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]]의 것이다. 단어 $w \in \{0, 1\}^*$가 뜻하는 기계 $M_w$는 [[code-of-a-turing-machine|튜링 기계의 부호]]의 것이고, $M_w$가 $t$걸음 안에 수용한다는 것은 [[clocked-universal-function|시계가 달린 보편 함수]]의 것이다. $\#$은 [[turing-machine|튜링 기계]]의 글자 $2$이고, $\#$으로 묶은 단어 $\langle \dots \rangle_{\#}$은 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (8)의 것이다. 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]], 단어와 언어는 [[formal-language|언어와 언어의 연산]]의 것이다.

**시계가 달린 정지 문제.** $w, x \in \{0, 1\}^*$이고 $m$, $t$가 수일 때
$$
\begin{aligned}
&\langle w, x, 1^m, 1^t \rangle_{\#} \\
&\quad = w \# x \# 1^m \# 1^t
\end{aligned}
$$
이다. 이런 단어 가운데 다음을 만족하는 것 전체의 언어를 $\mathrm{BH} \subseteq \{0, 1, \#\}^*$라 하고 **시계가 달린 정지 문제**(bounded halting problem)라 한다.

> $|y| = m$이고 $M_w$가 $x \# y$를 $t$걸음 안에 수용하는 $y \in \{0, 1\}^*$가 있다.

다음이 성립한다.

1. ($\mathsf{NP}$에 속한다) $\mathrm{BH} \in \mathsf{NP}$이다.
2. (환원) $L \subseteq \{0, 1\}^*$이고 $L \in \mathsf{NP}$이면, $w \in \{0, 1\}^*$와 수 $C, d, C', d' \ge 1$이 있어 다음이 성립한다. 수 $n$에 대하여
   $$
   \begin{aligned}
   p(n) &= Cn^d + C, \\
   s(n) &= C'(n + p(n) + 1)^{d'} + C'
   \end{aligned}
   $$
   으로 두면, $x \in \{0, 1\}^*$에서
   $$
   f(x) = \langle w, x, 1^{p(|x|)}, 1^{s(|x|)} \rangle_{\#}
   $$
   를 값으로 하는 함수 $f$는 $L$을 $\mathrm{BH}$로 다항 시간에 환원한다.
3. (NP 완전) $\{0, 1, \#\}$ 위의 언어 $\mathrm{BH}$는 NP 완전이다. 따라서 다음이 성립한다.
   - (i) $\mathrm{BH} \in \mathsf{P}$인 것은 정확히 $\mathsf{P} = \mathsf{NP}$일 때이다.
   - (ii) $\{0, 1, \#\}^* - \mathrm{BH}$는 coNP 완전이다.
   - (iii) 언어 $L$이 $\mathsf{NP}$에 속하는 것은 정확히, $L \subseteq A^*$이고 $A$ 위의 언어 $L$이 $\mathrm{BH}$로 다항 시간에 환원되는 입력 알파벳 $A$가 있을 때이다.
   - (iv) $\{0, 1\}$ 위의 언어 가운데에도 NP 완전인 것이 있다.
4. (증명서의 길이를 정해 두면) 수 $k$를 하나 정하면, $m = k$이고 $\mathrm{BH}$에 속하는 단어 $\langle w, x, 1^m, 1^t \rangle_{\#}$ 전체의 언어는 $\mathsf{P}$에 속한다.
:::

:::english
$\mathsf{NP}$ and $\mathsf{coNP}$ are as in "certificates and the class NP", NP-complete and coNP-complete as in "NP-complete languages", $\le_{\mathrm{p}}$ as in "polynomial-time reduction", and $\mathsf{P}$ as in "polynomial-time function". The machine $M_w$ denoted by a word $w \in \{0, 1\}^*$ is as in "codes of Turing machines", and acceptance by $M_w$ within $t$ steps is as in "a clocked universal function". $\#$ is the letter $2$ of "Turing machine", and the word $\langle \dots \rangle_{\#}$ packed with $\#$ is as in (8) of "closure properties of polynomial-time functions". Numbers and input alphabets are as in "time and space of a Turing machine", words and languages as in "languages and operations on languages".

**The bounded halting problem.** For $w, x \in \{0, 1\}^*$ and numbers $m$, $t$ we have
$$
\begin{aligned}
&\langle w, x, 1^m, 1^t \rangle_{\#} \\
&\quad = w \# x \# 1^m \# 1^t .
\end{aligned}
$$
The language $\mathrm{BH} \subseteq \{0, 1, \#\}^*$ of all such words satisfying the following condition is called the **bounded halting problem**.

> There is $y \in \{0, 1\}^*$ with $|y| = m$ such that $M_w$ accepts $x \# y$ within $t$ steps.

The following hold.

1. (Membership in $\mathsf{NP}$) $\mathrm{BH} \in \mathsf{NP}$.
2. (The reduction) If $L \subseteq \{0, 1\}^*$ and $L \in \mathsf{NP}$, then there are $w \in \{0, 1\}^*$ and numbers $C, d, C', d' \ge 1$ such that the following holds. For numbers $n$ put
   $$
   \begin{aligned}
   p(n) &= Cn^d + C, \\
   s(n) &= C'(n + p(n) + 1)^{d'} + C'.
   \end{aligned}
   $$
   Then the function $f$ with value
   $$
   f(x) = \langle w, x, 1^{p(|x|)}, 1^{s(|x|)} \rangle_{\#}
   $$
   at $x \in \{0, 1\}^*$ polynomial-time reduces $L$ to $\mathrm{BH}$.
3. (NP-completeness) The language $\mathrm{BH}$ over $\{0, 1, \#\}$ is NP-complete. Hence the following hold.
   - (i) $\mathrm{BH} \in \mathsf{P}$ if and only if $\mathsf{P} = \mathsf{NP}$.
   - (ii) $\{0, 1, \#\}^* - \mathrm{BH}$ is coNP-complete.
   - (iii) A language $L$ belongs to $\mathsf{NP}$ if and only if there is an input alphabet $A$ with $L \subseteq A^*$ such that the language $L$ over $A$ is polynomial-time reducible to $\mathrm{BH}$.
   - (iv) There are NP-complete languages over $\{0, 1\}$ as well.
4. (Fixing the length of the certificate) For a fixed number $k$, the language of all words $\langle w, x, 1^m, 1^t \rangle_{\#}$ in $\mathrm{BH}$ with $m = k$ belongs to $\mathsf{P}$.
:::

## 직관

NP 완전이라는 말을 정의했다고 해서 그런 언어가 있다는 것이 저절로 나오지는 않습니다. $\mathsf{NP}$의 모든 언어를 혼자 감당하는 언어가 정말 있을까요? 이 정리는 있다고 답합니다. 방법은 정의를 그대로 문제로 만드는 것입니다.

$\mathsf{NP}$의 언어는 "$x$에 대해 이러이러한 증명서 $y$가 있는가"라는 물음입니다. 언어마다 다른 것은 증명서를 확인하는 기계뿐입니다. 그렇다면 기계까지 입력으로 받아 버리면 됩니다. "기계 $w$와 입력 $x$가 있다. 길이 $m$인 증명서 가운데 이 기계가 $t$걸음 안에 받아들이는 것이 있는가?" 이것이 $\mathrm{BH}$입니다. 특정한 언어를 $\mathrm{BH}$로 환원할 때는 그 언어를 확인하는 기계를 $w$ 자리에 적어 넣기만 하면 됩니다.

$m$과 $t$를 숫자로 적지 않고 $1$의 줄로 적은 것에는 까닭이 있습니다. $\mathrm{BH}$가 $\mathsf{NP}$에 속하려면 증명서의 길이와 확인하는 걸음 수가 **입력의 길이**의 다항식 이하여야 합니다. $1$을 $t$개 적으면 입력이 이미 $t$보다 길므로, $t$걸음을 흉내 내는 일이 입력의 길이에 견주어 길지 않습니다. 환원하는 쪽에서도 손해가 없습니다. $p(|x|)$와 $s(|x|)$가 다항식이어서 $1$을 그만큼 적는 일을 다항 시간에 할 수 있습니다.

이 언어는 계산에 대한 물음을 그대로 옮긴 것이어서, 일부러 만든 문제처럼 보입니다. 논리식이나 그래프에 관한 자연스러운 문제는 다음 단원에서 다룹니다.

## 증명

:::idea
(1) 증명서는 $y$ 자신이고, 시계가 달린 보편 함수로 확인한다. (2) $L$의 검증기를 결정하는 기계의 부호를 $w$로 잡고, 증명서의 길이와 걸음 수를 $x$의 길이에서 계산해 $1$의 줄로 적는다. (3) $\{0, 1\}$ 위의 언어만 환원하면 충분하다는 것은 NP 완전 언어의 (1)이 맡는다. (4) 정해 둔 길이의 단어는 유한 개이므로 하나씩 넣어 본다.
:::

:::hint
$z = \langle w, x, 1^m, 1^t \rangle_{\#}$이면 $m \le |z|$이다. 그러므로 $y$의 길이는 저절로 $|z|$ 이하이다.
:::

:::hint
$L$의 검증기는 두 단어 $x$, $y$의 관계이고 $M_w$는 단어 하나를 읽는다. $x \# y$를 한 단어로 보면 이 관계는 $\{0, 1, \#\}$ 위의 언어가 된다.
:::

:::hint
$x \# y$의 길이는 $|x| + |y| + 1$이다. $|y|$를 정확히 $p(|x|)$로 고정하면 $x$만 보고 걸음 수의 상한을 적을 수 있다.
:::

:::proof
[[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[clocked-universal-function|시계가 달린 보편 함수]]의 번호는 "CU", [[class-np|증명서와 NP]]의 번호는 "NP", [[polynomial-time-reduction|다항 시간 환원]]의 번호는 "PR", [[np-complete-language|NP 완전 언어]]의 번호는 "NC"를 붙여 인용한다. $\operatorname{clock}$은 CU의 함수를 $B = \{0, 1, \#\}$, $E = \{1\}$로 쓴 것이다. $\{0, 1, \#\}$ 위의 단어는 모든 $M_w$가 읽을 수 있으므로, $u \in \{0, 1, \#\}^*$에서 $\operatorname{clock}(w, u, 1^t) = 1$인 것은 정확히 $M_w$가 $u$를 $t$걸음 안에 수용할 때이다.

$X = \{0, 1\}^* \times \{0, 1\}^* \times \{1\}^* \times \{1\}^*$이라 하자. $\#$은 $0$, $1$과 다르므로 CL (8)을 $X$와 글자 $\#$에 쓸 수 있다. 묶은 단어 $z$는 $w$, $x$, $1^m$, $1^t$을 정하고, 이들은 $\operatorname{part}_1(z), \dots, \operatorname{part}_4(z)$이다. 모든 $z \in \{0, 1, \#\}^*$에서 $\operatorname{part}_i(z)$를 $z_i$로 줄여 쓴다. $z$에서 이 값을 주는 함수는 $\mathsf{FP}$의 원소이고, 묶은 단어 전체의 언어는 $\mathsf{P}$에 속한다.

**(1)** $z \in \{0, 1, \#\}^*$, $y \in \{0, 1\}^*$에 대하여 $R(z, y)$를 다음 셋이 모두 성립하는 것으로 정한다.
- $z$는 $X$의 원소를 묶은 단어이다.
- $|y| = |z_3|$이다.
- $\operatorname{clock}(z_1, z_2 \# y, z_4) = 1$이다.

$z$, $y$에서 값이 $z_2 \# y$인 함수는 [[polynomial-time-function|다항 시간 함수]]의 (6)의 (iii)과 CL (1), (2)에 의해 $\mathsf{FP}$의 원소이다. CU (4)에 의해 $\operatorname{clock} \in \mathsf{FP}$이므로, BF (4)의 (i)과 CL (4)에 의해 $R \in \mathsf{P}$이다. 정의에 의해 $z \in \mathrm{BH}$인 것은 정확히 $R(z, y)$인 $y \in \{0, 1\}^*$가 있을 때이다. $R(z, y)$이면 CL (8)의 (i)의 길이의 식에 의해 $|y| = |z_3| \le |z|$이다. NP (2)의 (iii)을 $p(n) = n$으로 쓰면 $\mathrm{BH} \in \mathsf{NP}$이다.

**(2)** *검증기의 기계.* NP (2)의 (i)에 의해, $\mathsf{P}$에 속하는 $R \subseteq \{0, 1\}^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어 $p(n) = Cn^d + C$로 두면 모든 $x \in \{0, 1\}^*$에서

> (a) $x \in L$인 것은 정확히 $|y| = p(|x|)$이고 $R(x, y)$인 $y \in \{0, 1\}^*$가 있을 때이다.

$V = \{x \# y : R(x, y)\} \subseteq \{0, 1, \#\}^*$로 둔다. CL (8)의 (ii)에 의해 $V \in \mathsf{P}$이다. CU (6)의 (ii)에 의해 $w \in \{0, 1\}^*$와 수 $C', d' \ge 1$이 있어 모든 $u \in \{0, 1, \#\}^*$에서

> (b) $u \in V$인 것은 정확히 $\operatorname{clock}(w, u, 1^{C'|u|^{d'} + C'}) = 1$일 때이다.

*환원.* $x, y \in \{0, 1\}^*$이고 $|y| = p(|x|)$라 하자. $u = x \# y$의 길이는 $|x| + p(|x|) + 1$이므로 $C'|u|^{d'} + C' = s(|x|)$이다. 묶은 단어 $x \# y$는 $x$와 $y$를 정하므로 $R(x, y)$인 것은 $u \in V$인 것과 같고, (b)에 의해 이것은 $M_w$가 $x \# y$를 $s(|x|)$걸음 안에 수용한다는 것이다. (a)와 합치면, $x \in L$인 것은 정확히 $|y| = p(|x|)$이고 $M_w$가 $x \# y$를 $s(|x|)$걸음 안에 수용하는 $y$가 있을 때이다. 이것은 $f(x) \in \mathrm{BH}$라는 것이다.

*$f \in \mathsf{FP}$.* $w$는 $x$와 상관없는 단어이다. $x$에서 $1^{p(|x|)}$을 주는 함수는 BF (2)의 (iv)에 의해, 이어서 $1^{|x| + p(|x|) + 1}$을 주는 함수는 BF (2)의 (i)과 [[polynomial-time-function|다항 시간 함수]]의 (6)의 (iii)에 의해 $\mathsf{FP}$의 원소이다. 이 단어의 길이에 BF (2)의 (iv)를 $C'$, $d'$으로 쓰면 $1^{s(|x|)}$이다. 넷을 묶는 함수는 CL (8)의 (i)에 의해 $\mathsf{FP}$의 원소이고, CL (1)과 (2)에 의해 $f \in \mathsf{FP}$이다.

**(3)** $\varepsilon$에는 $\#$이 나오지 않으므로 $\varepsilon \notin \mathrm{BH}$이고, $\mathrm{BH} \ne \{0, 1, \#\}^*$이다. PR (4)에 의해 $\mathsf{NP}$는 아래로 닫혀 있고, (2)에 의해 $\{0, 1\}$ 위의 $\mathsf{NP}$의 언어는 모두 $\mathrm{BH}$로 환원된다. NC (1)의 (ii)에 의해 $\mathrm{BH}$는 NP 어려움이다. 글자가 음의 정수이거나 여러 개인 알파벳 위의 언어도 NC (1)의 (ii)에 들어 있다. (1)과 합치면 $\mathrm{BH}$는 NP 완전이다.

(i)은 NC (3)의 (ii), (ii)는 NC (4)이다. (iii) $L \in \mathsf{NP}$이면 $L \subseteq A^*$인 $A$를 아무것이나 잡아도 $L \le_{\mathrm{p}} \mathrm{BH}$이다. 거꾸로 $L \le_{\mathrm{p}} \mathrm{BH}$이면 (1)과 PR (4)에 의해 $L \in \mathsf{NP}$이다. (iv) PR (6)의 (i)에서 $\{0, 1, \#\}$에 대한 $\varphi$를 잡으면 NC (6)에 의해 $\varphi(\mathrm{BH}) \subseteq \{0, 1\}^*$는 NP 완전이다.

**(4)** 길이가 $k$인 $y \in \{0, 1\}^*$는 유한 개이다. $y$를 하나 정하면, "$z$는 $X$의 원소를 묶은 단어이고 $z_3 = 1^k$이며 $\operatorname{clock}(z_1, z_2 \# y, z_4) = 1$이다"인 $z$ 전체의 언어는 (1)에서와 같이 $\mathsf{P}$에 속한다. 구하는 언어는 이런 유한 개의 언어의 합집합이므로 CL (4)에 의해 $\mathsf{P}$에 속한다.
:::

## 예시와 반례

:::example[작은 기계 하나로]
$u = 4$, $v = 5$이고 전이함수가 다음과 같은 표준 기계 $M$을 생각합니다. 칸에는 다음 상태와 머리의 움직임을 적었고, 쓰는 글자는 읽은 글자 그대로입니다.

| 상태 | ${\blacktriangleright}$ | $\square$ | $0$ | $1$ | $\#$ |
|---|---|---|---|---|---|
| $1$ | $1, 1$ | $3, 0$ | $1, 1$ | $1, 1$ | $4, 1$ |
| $4$ | $3, 0$ | $3, 0$ | $3, 0$ | $2, 0$ | $3, 0$ |

$M$은 $\#$을 찾아 오른쪽으로 가고, 그 다음 글자가 $1$이면 수용합니다. $w = \operatorname{desc}(M)$이라 합시다. $x = 01$이고 $y = 100$이면 왼쪽 끝 기호에서 한 걸음, $0$과 $1$에서 두 걸음, $\#$에서 한 걸음, 마지막 $1$에서 한 걸음을 써서 다섯 걸음 만에 수용합니다. $y$가 $1$로 시작하지 않으면 몇 걸음을 주어도 수용하지 않습니다.

그러므로 $w \# 01 \# 111 \# 11111$은 $\mathrm{BH}$에 속하고, 끝의 $1$을 하나 뺀 $w \# 01 \# 111 \# 1111$은 속하지 않습니다. $m = 0$이면 $y = \varepsilon$뿐이고 $\#$ 다음이 빈칸이므로, $t$가 얼마이든 $w \# 01 \# \# 1^t$은 $\mathrm{BH}$에 속하지 않습니다.
:::

:::example[환원한 단어의 길이]
$L$의 증명서의 길이가 $p(n) = n + 1$이고, 검증기의 기계에 대한 걸음 수의 상한이 $|u|^2 + 1$이라 합시다($C = d = C' = 1$, $d' = 2$). 길이가 $3$인 $x$에서 $p(3) = 4$이고 $x \# y$의 길이는 $8$이므로 $s(3) = 65$입니다. $f(x)$의 길이는 $|w| + 3 + 4 + 65 + 3 = |w| + 75$입니다. 마지막 $3$은 $\#$의 개수입니다. $w$는 $L$마다 한 번 정해지는 단어여서 $x$가 길어져도 그대로입니다.
:::

:::counterexample[증명서의 길이를 정해 둔 언어]
$\mathrm{BH}$에서 $m = 10$인 단어만 모은 언어를 생각합시다. 확인할 $y$는 $1024$개로 많지만 정해진 개수이므로, 모두 넣어 보아도 (4)에 의해 다항 시간입니다. (2)의 $f$는 이 언어로 가는 환원 노릇을 하지 못합니다. $x \in L$이어도 $p(|x|) \ne 10$이면 $f(x)$는 이 언어에 속하지 않기 때문입니다. $x$가 길어지면 $p(|x|)$도 커지고, 확인할 $y$의 개수 $2^{p(|x|)}$은 정해진 어느 수보다도 커집니다.
:::

## 확인 질문

:::check[걸음 수 t 를 필요한 것보다 크게 적으면 답이 달라질까요?]
"예"가 "아니오"로 바뀌지는 않습니다. $M_w$가 $x \# y$를 $t$걸음 안에 수용하면, [[clocked-universal-function|시계가 달린 보편 함수]]의 (4)에 의해 $t' \ge t$인 모든 $t'$에서도 $t'$걸음 안에 수용합니다. 하지만 "아니오"가 "예"로 바뀔 수는 있습니다. 첫 예시에서 $1$이 네 개일 때와 다섯 개일 때가 그렇습니다.
:::

:::check[이 정리는 BH 를 다항 시간에 풀 수 없다는 증명일까요?]
아닙니다. (3)의 (i)은 $\mathrm{BH} \in \mathsf{P}$인지가 $\mathsf{P} = \mathsf{NP}$인지와 같은 물음이라는 것입니다. 어느 쪽인지는 알려지지 않았습니다. 이 정리가 말하는 것은 $\mathsf{NP}$의 모든 언어에 대한 물음을 언어 하나에 대한 물음으로 바꿀 수 있다는 것입니다.
:::
